{
  description = "magnt CLI and MCP server";

  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";

  outputs =
    { self, nixpkgs, ... }:
    let
      forLinux = nixpkgs.lib.genAttrs [
        "x86_64-linux"
        "aarch64-linux"
      ];
      withToolchain =
        build:
        forLinux (
          system:
          let
            pkgs = nixpkgs.legacyPackages.${system};
            nodejs = pkgs.callPackage ./nix/toolchain.nix { };
          in
          build pkgs nodejs
        );
    in
    {
      nixosModules.default = import ./nix/module.nix self [
        "environment"
        "systemPackages"
      ];
      homeModules.default = import ./nix/module.nix self [
        "home"
        "packages"
      ];

      packages = withToolchain (
        pkgs: nodejs: rec {
          magnt = pkgs.callPackage ./nix/package.nix { inherit nodejs; };
          default = magnt;
          nixos-test = import ./nix/test-vm.nix {
            inherit pkgs nodejs;
            magnt = self;
          };
        }
      );

      apps = forLinux (system: rec {
        magnt = {
          type = "app";
          program = "${self.packages.${system}.magnt}/bin/magnt";
          meta.description = self.packages.${system}.magnt.meta.description;
        };
        default = magnt;
      });

      formatter = forLinux (system: nixpkgs.legacyPackages.${system}.nixfmt);

      devShells = withToolchain (
        pkgs: nodejs: {
          default = pkgs.mkShell {
            TSRS_BINARY = "${pkgs.callPackage ./nix/tsrs.nix { }}/bin/tsrs";
            packages = [
              nodejs
              pkgs.git
              pkgs.python3
              pkgs.procps
              pkgs.pkg-config
              pkgs.patchelf
            ];
            npm_package_config_node_gyp_nodedir = "${nodejs.dev}";
          };
        }
      );

      checks = withToolchain (
        pkgs: nodejs: {
          development = pkgs.callPackage ./nix/check-development.nix {
            shell = self.devShells.${pkgs.stdenv.hostPlatform.system}.default;
            inherit (self.packages.${pkgs.stdenv.hostPlatform.system}.magnt) npmDeps;
          };
          formatting =
            pkgs.runCommand "rea-nix-format-check"
              {
                nativeBuildInputs = [ self.formatter.${pkgs.stdenv.hostPlatform.system} ];
              }
              ''
                nixfmt --check ${./flake.nix} ${./nix}/*.nix
                touch "$out"
              '';
          native-addon = pkgs.callPackage ./nix/check-addon.nix {
            inherit nodejs;
            shell = self.devShells.${pkgs.stdenv.hostPlatform.system}.default;
          };
          installed = pkgs.callPackage ./nix/installed.nix {
            inherit nodejs;
            magnt = self.packages.${pkgs.stdenv.hostPlatform.system}.magnt;
          };
          toolchain =
            pkgs.runCommand "rea-toolchain-check"
              {
                inherit (self.devShells.${pkgs.stdenv.hostPlatform.system}.default)
                  nativeBuildInputs
                  TSRS_BINARY
                  ;
              }
              ''
                for tool in node npm; do
                  if [ "$(command -v "$tool")" != "${nodejs}/bin/$tool" ]; then
                    echo "Expected the pinned $tool in the magnt development shell" >&2
                    exit 1
                  fi
                done
                test "$(node --version)" = "v$(cat ${./.nvmrc})"
                test "npm@$(npm --version)" = "$(node -p 'require("${./package.json}").packageManager')"
                for tool in git python3 ps pkg-config patchelf; do
                  "$tool" --version
                done
                echo 'const values: Array<string> = ["magnt"];' > sample.ts
                "$TSRS_BINARY" --noEmit sample.ts
                touch "$out"
              '';
          profile = pkgs.callPackage ./nix/check-profile.nix {
            inherit nodejs;
            magnt = self.packages.${pkgs.stdenv.hostPlatform.system}.magnt;
          };
          nixos = import ./nix/check-module.nix {
            inherit nixpkgs pkgs;
            magnt = self;
          };
        }
      );
    };
}
