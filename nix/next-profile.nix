{
  runCommand,
  magnt,
  nodejs,
}:

let
  nextNode = runCommand "rea-nodejs-${nodejs.version}" { } ''
    install -Dm755 ${nodejs}/bin/node "$out/bin/node"
  '';
  nextRea = runCommand "magnt-0.0.0-rc.1" { } ''
    base=${magnt}/lib/node_modules/magnt
    root="$out/lib/node_modules/magnt"
    mkdir -p "$out/bin" "$root/scripts"
    for entry in "$base"/*; do
      if [ "$entry" != "$base/scripts" ]; then ln -s "$entry" "$root/"; fi
    done
    ln -s "$base/scripts/lib" "$root/scripts/lib"
    substitute "$base/scripts/magnt.mjs" "$root/scripts/magnt.mjs" \
      --replace-fail "${nodejs}/bin" "${nextNode}/bin"
    chmod +x "$root/scripts/magnt.mjs"
    ln -s "$root/scripts/magnt.mjs" "$out/bin/magnt"
    ln -s "$root/scripts/magnt.mjs" "$out/bin/magnt"
  '';
in
{
  inherit nextNode nextRea;
}
