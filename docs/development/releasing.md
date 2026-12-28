# Releasing magnt

A release is a GitHub release in this repository with one file, `magnt.tgz`.
Installation, `magnt update`, the plugins and the curl wrapper all download that
file. Nothing is published to npm or any other registry.

## Set the version

On a branch, set the new version:

```bash
npm run version:set -- 8.1.0
```

This updates `package.json`, `package-lock.json`, the three plugin manifests,
the pinned download addresses in the plugin servers, the installation guide,
the GitHub Actions example and the website, then regenerates the package metadata and the Cursor
copy of the skill.

Add a `## 8.1.0` section at the top of `CHANGELOG.md`. The release uses that
section as its notes. Name anything that stops working and how to migrate.
Commit, open a pull request and merge it after its checks pass.

The pinned addresses point to a file that exists only after the release is
published. Publish soon after merging, because a plugin installed in between
cannot download its server.

### Compatibility

The supported public surface includes documented CLI commands/options, MCP tool
names and input/result contracts, saved evidence formats and supported runtime
requirements. Before adding `!` or a `BREAKING CHANGE` footer, a PR must identify
a previously valid call or configuration that will fail or change meaning,
explain why compatibility cannot be preserved, and give its migration. Prefer
optional additions, compatibility adapters and a documented deprecation period.
Maintainers review this impact before merging.

## Publish

In the repository's **Actions** tab, open **Release** and choose **Run
workflow** on the default branch, or run:

```bash
gh workflow run release.yml --ref main
```

If GitHub has no free Mac runners, select **Publish without the macOS checks** or
add `-f skip_mac=true`. Every other check stays required, and the package does not
change: it is always built on Linux. That version is then published untested on
macOS.

The workflow:

1. Reads the version from `package.json`. It stops if the tag `magnt-VERSION`
   already exists or `CHANGELOG.md` has no section for the version.
2. Runs the full CI qualification on that exact commit. This includes the native
   package hosts, and builds the package that will be released.
3. Installs that package on a clean runner and exercises its CLI and MCP server.
4. Checks the package against its recorded SHA-256, creates the tag and the
   GitHub release, and uploads the package as `magnt.tgz`.

A version with a prerelease suffix, such as `8.1.0-rc.1`, is published as a
prerelease. The latest-release address and `magnt update` skip prereleases.

After it finishes, install the latest release from the
[installation guide](../getting-started/installation.md#start-setup) and run
`magnt --version`. Then hash `rea-windows-x64.node` from the release and add the
version and digest to the
[Windows addon table](https://github.com/heldworld/magnt/blob/main/native/windows/README.md#published-windows-x64-addon-digests).

## If a release fails

Before the last job, nothing has been published. Rerun the failed jobs, or merge
a fix and start the workflow again with the same version.

If the last job created the release without uploading `magnt.tgz`, delete that
release and its tag, then rerun the job. Do not replace the file of a release
people can already download. Publish a new version instead.

## Check the packed catalog with client engines

A client that cannot compile one advertised pattern can reject the whole tools
list. Release qualification runs `ci.yml` on the release revision, and its build
job checks the advertised catalog with every client engine and, in full qualification, Python
`jsonschema`; a refusal fails qualification, so publication does not start.

To check the archive itself, for example when auditing a release or
investigating a client report, install the exact qualified archive: the
`package.tgz` in the release run's `verified-release-package` artifact.
The Linux x64 `package-e2e` job uploads it during full qualification with
seven days of retention. The publish job downloads that same archive.
If the artifact is missing, check the qualification job and artifact expiry.
A root `npm pack` lacks the release manifest, `npm-shrinkwrap.json` and bundled
dependencies.

The check needs Go and Python 3.10 or later on the host. It runs in a subshell, so
its cleanup trap removes the archive, installed package and Python engines on
success or failure without replacing your shell's own trap.

```bash
(
  set -eu
  work="$(mktemp -d)"
  trap 'rm -rf "$work"' EXIT
  gh run download "$RELEASE_RUN_ID" --repo heldworld/magnt \
    --name verified-release-package --dir "$work/verified"
  npm install --ignore-scripts --no-save --no-package-lock --no-audit --no-fund \
    --prefix "$work/prefix" "$work/verified/package.tgz"
  python3 -m venv "$work/engines"
  "$work/engines/bin/pip" install --require-hashes \
    -r scripts/verify/advertised-schemas/requirements.txt
  MAGNT_REQUIRE_SCHEMA_ENGINES=1 MAGNT_SCHEMA_ENGINES_PYTHON="$work/engines/bin/python" \
    node scripts/verify-advertised-schemas.mjs --complete \
    --package-root="$work/prefix/node_modules/magnt"
)
```

Set `RELEASE_RUN_ID` to the release workflow run that qualified the version.
Run it from a checkout of the release commit after `npm run build:cached`; the
checkout supplies the checker and the profile list, and the installed package
supplies every listing. The run must report each engine with its version,
including `go regexp (RE2)`, `re2 (C++)`, `rust regex`, `rust fancy-regex`,
`rust jsonschema` and `python jsonschema`; a missing engine fails instead of
passing. Report any refusal as a release defect.

## Package contents

Package verification selects files with npm, then packs an owned staging directory.
The release manifest omits development dependencies and development-only overrides;
its generated `npm-shrinkwrap.json` preserves the runtime dependency resolutions
and integrity values from `package-lock.json`. Runtime or unresolved overrides
fail packaging rather than being dropped. Source metadata is never rewritten.
The archive bundles production dependencies. The producer includes all locked PTY platform
archives after checking their integrity, without re-resolving the runtime tree.
Optional Frida stays outside the bundle so ordinary npm installation can retain
its host-specific installer.
