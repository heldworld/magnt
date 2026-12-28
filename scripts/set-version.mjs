#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import semver from "semver";

const [version, ...extra] = process.argv.slice(2);
if (
  version === undefined ||
  semver.valid(version) !== version ||
  version.includes("+") ||
  extra.length > 0
) {
  process.stderr.write("Usage: npm run version:set -- VERSION\n");
  process.exit(2);
}

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const { name, version: previous } = JSON.parse(
  await readFile(join(root, "package.json"), "utf8"),
);
const updateJson = async (path, update) => {
  const value = JSON.parse(await readFile(join(root, path), "utf8"));
  update(value);
  await writeFile(join(root, path), `${JSON.stringify(value, null, 2)}\n`);
};
for (const path of [
  "package.json",
  ".claude-plugin/plugin.json",
  ".codex-plugin/plugin.json",
  ".cursor-plugin/plugin.json",
])
  await updateJson(path, (value) => {
    value.version = version;
  });
await updateJson("package-lock.json", (lock) => {
  lock.version = version;
  lock.packages[""].version = version;
});

const pin = `/releases/download/${name}-${previous}/`;
for (const path of [
  "mcp.json",
  ".claude-plugin/plugin.json",
  ".codex-plugin/mcp.json",
  "docs/getting-started/installation.md",
  "examples/github-actions/magnt-analysis.yml",
  "website/public/get-started/index.html",
]) {
  const content = await readFile(join(root, path), "utf8");
  if (!content.includes(pin))
    throw new Error(`${path} does not pin ${name} ${previous}`);
  await writeFile(
    join(root, path),
    content.replaceAll(pin, `/releases/download/${name}-${version}/`),
  );
}

for (const script of [
  "scripts/generate-package-metadata.mjs",
  "scripts/generate-cursor-plugin-skill.mjs",
]) {
  const { status } = spawnSync(process.execPath, [join(root, script)], {
    cwd: root,
    stdio: "inherit",
  });
  if (status !== 0) process.exit(status ?? 1);
}
process.stdout.write(
  `${name} ${previous} -> ${version}. Add a CHANGELOG.md section for it, then commit.\n`,
);
