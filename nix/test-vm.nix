{
  pkgs,
  magnt,
  nodejs,
}:
let
  package = magnt.packages.${pkgs.stdenv.hostPlatform.system}.default;
  inherit
    (pkgs.callPackage ./next-profile.nix {
      inherit nodejs;
      magnt = package;
    })
    nextRea
    ;
  verifyMcp = ''
    started=$SECONDS
    env -i HOME="$HOME" PATH=/no-ambient-tools MAGNT_MCP_DOCTOR_DEADLINE_MS=300000 \
      "''${command[@]}" doctor --json > mcp.json || {
      status=$?
      echo "Guest MCP doctor exited $status after $((SECONDS - started)) seconds" >&2
      jq -c '.checks[]? | select(.ok == false) | {name, detail: .detail[:320]}' mcp.json >&2 || true
      exit "$status"
    }
    echo "Guest MCP doctor passed in $((SECONDS - started)) seconds" >&2
    jq -e '
      .healthy and .adapter == "production-stdio"
      and .inventory.tools.observed > 0
      and .inventory.tools.expected == .inventory.tools.observed
    ' mcp.json
  '';
  smoke = pkgs.writeShellScript "rea-user-check" ''
    set -euo pipefail
    trap 'echo "magnt guest check failed at line $LINENO" >&2' ERR
    test "$(id -u)" != 0
    test ! -e "$HOME/.claude.json"
    test "$(command -v magnt)" = /run/current-system/sw/bin/magnt
    test "$(magnt --version)" = "$(magnt --version)"
    magnt doctor --json > host.json || test -s host.json
    jq -e '.checks[] | select(.name == "host") | .ok and (.detail | contains("nixos"))' host.json

    magnt setup --client claude_code --yes --json > setup.json
    jq -e '.status == "ready"' setup.json
    jq -e '.mcpServers.magnt | .command == "/run/current-system/sw/bin/magnt" and .args == ["mcp"]' .claude.json
    cp .claude.json before.json
    magnt setup --client claude_code --yes --json > again.json
    jq -e '.status == "ready" and .appliedActions == []' again.json
    cmp before.json .claude.json

    mapfile -t command < <(jq -r '.mcpServers.magnt | .command, .args[]' .claude.json)
    ${verifyMcp}

    cp /run/current-system/sw/bin/ls sample-elf
    magnt inspect-artifact ./sample-elf --json > elf.json
    jq -e '.normalized_result.substeps[0].evidence.normalized_result.manifest.root_format == "elf"' elf.json
    if magnt update --json > update.json; then exit 1; fi
    jq -e '.reason == "managed-installation"' update.json
  '';
  systemCheck = pkgs.writeShellScript "rea-system-switch" ''
    set -euo pipefail
    trap 'echo "magnt system switch check failed at line $LINENO" >&2' ERR
    test "$(id -u)" != 0
    cmp before.json .claude.json
    mapfile -t command < <(jq -r '.mcpServers.magnt | .command, .args[]' .claude.json)
    test "''${command[0]}" -ef "$1/bin/magnt"
    test "$(command -v magnt)" -ef "$1/bin/magnt"
    ${verifyMcp}
    cmp before.json .claude.json
  '';
  userSmoke = pkgs.writeShellScript "rea-profile-check" ''
    set -euo pipefail
    test ! -e "$HOME/.claude.json"
    test "$(command -v magnt)" = /etc/profiles/per-user/profileuser/bin/magnt
    magnt setup --client claude_code --yes --json > setup.json
    jq -e '.status == "ready"' setup.json
    jq -e '.mcpServers.magnt | .command == "/etc/profiles/per-user/profileuser/bin/magnt" and .args == ["mcp"]' .claude.json
    cp .claude.json user.json
    /run/current-system/sw/bin/magnt setup --client claude_code --yes --json > system.json
    jq -e '.status == "ready"' system.json
    jq -e '.mcpServers.magnt.command == "/run/current-system/sw/bin/magnt"' .claude.json
    magnt setup --client claude_code --yes --json > restored.json
    jq -e '.status == "ready"' restored.json
    cmp user.json .claude.json
    test -s "$HOME/.claude/skills/reverse-engineer-anything/SKILL.md"
  '';
  localRelease =
    selected:
    pkgs.writeText "rea-profile-flake.nix" ''
      {
        outputs = { self }: {
          packages.${pkgs.stdenv.hostPlatform.system}.default = derivation {
            name = "magnt";
            system = "${pkgs.stdenv.hostPlatform.system}";
            builder = builtins.storePath "${pkgs.bash}" + "/bin/bash";
            args = [ "-ec" "exec $core/bin/ln -s $selected $out" ];
            core = builtins.storePath "${pkgs.coreutils}";
            selected = builtins.storePath "${selected}";
          };
        };
      }
    '';
  generations = pkgs.writeShellScript "rea-generations" ''
    set -euo pipefail
    trap 'echo "magnt profile generation check failed at line $LINENO" >&2' ERR
    test "$(id -u)" != 0
    profile() {
      nix --offline --extra-experimental-features "nix-command flakes" profile "$@"
    }
    mkdir magnt
    cat ${localRelease package} > magnt/flake.nix
    profile add --impure "path:$HOME/magnt"
    profile list --json | jq -e '.elements | keys == ["magnt"]'
    cli="$HOME/.nix-profile/bin/magnt"
    test "$cli" -ef ${package}/bin/magnt
    mkdir -p .local/bin
    ln -s ../../.nix-profile/bin/magnt .local/bin/selected
    setup() {
      env -i HOME="$HOME" PATH=/no-ambient-tools "$1" setup \
        --client claude_code --client codex --client cursor --skill=false --yes --json
    }
    setup "$HOME/.local/bin/selected" > setup.json
    unlink .local/bin/selected
    jq -e '.status == "ready"' setup.json
    for file in .claude.json .cursor/mcp.json; do
      jq -e --arg cli "$cli" '.mcpServers.magnt | .command == $cli and .args == ["mcp"]' "$file"
    done
    grep -Fx "command = \"$cli\"" .codex/config.toml
    grep -Fx 'args = ["mcp"]' .codex/config.toml
    sha256sum .claude.json .cursor/mcp.json .codex/config.toml > configs
    mapfile -t command < <(jq -r '.mcpServers.magnt | .command, .args[]' .claude.json)

    verify() {
      test "$cli" -ef "$1/bin/magnt"
      ${verifyMcp}
      setup "$cli" > again.json
      jq -e '.status == "ready" and .appliedActions == []' again.json
      sha256sum -c configs
    }
    cat ${localRelease nextRea} > magnt/flake.nix
    profile upgrade --impure magnt
    profile list --json | jq -e '.elements | keys == ["magnt"]'
    verify ${nextRea}
    profile rollback
    verify ${package}
  '';
  removal = pkgs.writeShellScript "rea-profile-removal" ''
    set -euo pipefail
    trap 'echo "magnt profile removal failed at line $LINENO" >&2' ERR
    test "$(id -u)" != 0
    export XDG_STATE_HOME="$HOME/profile state"
    profile() {
      nix --offline --extra-experimental-features "nix-command flakes" \
        --option use-xdg-base-directories true profile "$@"
    }
    run() {
      env -i HOME="$HOME" XDG_STATE_HOME="$XDG_STATE_HOME" PATH=/no-ambient-tools "$@"
    }
    profile add ${package}
    profile list --json | jq -e '.elements | keys == ["magnt"]'
    cli="$XDG_STATE_HOME/nix/profile/bin/magnt"
    test "$cli" -ef ${package}/bin/magnt
    echo '{"mcpServers":{"other":{"command":"other-tool","args":["keep"]}}}' > .claude.json
    mkdir -p .codex .cursor
    cp .claude.json .cursor/mcp.json
    printf '%s\n' '[mcp_servers.other]' 'command = "other-tool"' > .codex/config.toml
    run "$cli" setup --client claude_code --client codex --client cursor --skill=false --yes --json > setup.json
    jq -e '.status == "ready"' setup.json
    for file in .claude.json .cursor/mcp.json; do
      jq -e --arg cli "$cli" '.mcpServers.magnt | .command == $cli and .args == ["mcp"]' "$file"
    done
    grep -Fx "command = \"$cli\"" .codex/config.toml
    sha256sum .claude.json .codex/config.toml .cursor/mcp.json > configs
    uninstall() {
      run "$1" uninstall --json > removal.json
      jq -e --arg status "$2" '
        .status == "complete" and
        ([.items[] | select(.name == "claude_code" or .name == "codex" or .name == "cursor")
          | select(.status == $status) | .name] | sort) == ["claude_code", "codex", "cursor"]
      ' removal.json
    }

    profile remove magnt
    test ! -e "$cli"
    uninstall ${package}/bin/magnt retained
    sha256sum -c configs
    profile rollback
    test "$cli" -ef ${package}/bin/magnt
    uninstall "$cli" removed
    for file in .claude.json .cursor/mcp.json; do
      jq -e '.mcpServers == {other: {command: "other-tool", args: ["keep"]}}' "$file"
    done
    grep -Fx '[mcp_servers.other]' .codex/config.toml
    grep -Fx 'command = "other-tool"' .codex/config.toml
    if grep -Fq '[mcp_servers.magnt]' .codex/config.toml; then exit 1; fi
    uninstall "$cli" skipped
    profile remove magnt
    test ! -e "$cli"
  '';
in
pkgs.testers.runNixOSTest {
  name = "magnt";
  requiredFeatures.kvm = false;
  globalTimeout = 3000;
  nodes.machine = {
    imports = [ magnt.nixosModules.default ];
    programs.magnt.enable = true;
    specialisation.preview.configuration.programs.magnt.package = nextRea;
    users.users.tester.isNormalUser = true;
    users.users.profileuser = {
      isNormalUser = true;
      packages = [ package ];
    };
    users.users.generationuser.isNormalUser = true;
    users.users.removaluser.isNormalUser = true;
    networking.useDHCP = false;
    environment.systemPackages = [ pkgs.jq ];
    virtualisation = {
      additionalPaths = [
        smoke
        systemCheck
        userSmoke
        generations
        removal
      ];
      cores = 3;
      memorySize = 3072;
      useNixStoreImage = true;
      writableStore = true;
      writableStoreUseTmpfs = true;
      vlans = [ ];
      qemu.networkingOptions = pkgs.lib.mkForce [ "-nic none" ];
    };
  };
  testScript = ''
    from datetime import timedelta

    machine.wait_for_unit("multi-user.target")
    machine.succeed("su - tester -c ${smoke}", timeout=timedelta(minutes=15))
    for system, package in [
        ("/run/booted-system/specialisation/preview", "${nextRea}"),
        ("/run/booted-system", "${package}"),
    ]:
        machine.succeed(f"{system}/bin/switch-to-configuration test", timeout=timedelta(minutes=5))
        machine.succeed(f"su - tester -c '${systemCheck} {package}'", timeout=timedelta(minutes=8))
    machine.succeed("su - profileuser -c ${userSmoke}", timeout=timedelta(minutes=5))
    machine.succeed("su - generationuser -c ${generations}", timeout=timedelta(minutes=15))
    machine.succeed("su - removaluser -c ${removal}", timeout=timedelta(minutes=8))
    machine.succeed("test ! -e /root/.claude.json")
  '';
}
