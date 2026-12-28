import { execFile } from "node:child_process";
import { cp, mkdir, readFile, symlink } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { promisify } from "node:util";

import { describe, expect, it } from "vitest";
import { parse } from "yaml";

import { SUPPORTED_NODE_VERSION_RANGE } from "../../src/domain/runtimeVersion.js";
import { releasePackageUrl } from "../../src/identity.js";
import { createTestTempDirectory } from "../fixtures/temporaryDirectory.js";

const execFileAsync = promisify(execFile);

const readJson = async (path: string): Promise<unknown> =>
  JSON.parse(await readFile(path, "utf8")) as unknown;

const packageVersion = async (): Promise<string> =>
  ((await readJson("package.json")) as { version: string }).version;

const pluginManifests = [
  ".claude-plugin/plugin.json",
  ".codex-plugin/plugin.json",
  ".cursor-plugin/plugin.json",
] as const;
const codexServer = ".codex-plugin/mcp.json";
const serverDeclarations = [
  ".claude-plugin/plugin.json",
  codexServer,
  "mcp.json",
] as const;
const cursorSkill = ".cursor-plugin/skills/reverse-engineer-anything/SKILL.md";
const pinnedServer = (version: string) => ({
  mcpServers: {
    magnt: { command: "npx", args: ["-y", releasePackageUrl(version), "mcp"] },
  },
});

describe("release configuration", () => {
  it("keeps doctor and setup runtime support aligned with package engines", async () => {
    expect(await readJson("package.json")).toMatchObject({
      engines: { node: SUPPORTED_NODE_VERSION_RANGE },
    });
  });

  it("keeps the lockfile and changelog aligned with the package version", async () => {
    const version = await packageVersion();
    expect(await readJson("package-lock.json")).toMatchObject({
      version,
      packages: { "": { version } },
    });
    const changelog = await readFile("CHANGELOG.md", "utf8");
    expect(/^## (\S+)/mu.exec(changelog)?.[1]).toBe(version);
  });

  it("prints only the requested version's release notes", async () => {
    const notes = async (version: string) =>
      (
        await execFileAsync(process.execPath, [
          "scripts/release-changelog.mjs",
          version,
        ])
      ).stdout;
    const current = await notes(await packageVersion());
    expect(current.trim()).not.toBe("");
    expect(current).not.toMatch(/^## /mu);
    await expect(notes("0.0.0-missing")).rejects.toThrow(
      'CHANGELOG.md has no "## 0.0.0-missing" section',
    );
  });

  it("publishes only the qualified package under the versioned tag", async () => {
    const workflow = parse(
      await readFile(".github/workflows/release.yml", "utf8"),
    ) as {
      on: unknown;
      jobs: Record<
        string,
        { needs?: string | string[]; permissions: unknown; steps?: unknown }
      >;
    };
    expect(workflow.on).toEqual({
      workflow_dispatch: {
        inputs: {
          skip_mac: expect.objectContaining({
            type: "boolean",
            default: false,
          }),
        },
      },
    });
    expect(workflow.jobs["rehearsal"]?.needs).toBe("qualification");
    expect(workflow.jobs["publish"]).toMatchObject({
      needs: ["version", "rehearsal"],
      permissions: { contents: "write" },
    });
    for (const [name, job] of Object.entries(workflow.jobs))
      if (name !== "publish")
        expect(job.permissions).toMatchObject({ contents: "read" });
    const publish = JSON.stringify(workflow.jobs["publish"]?.steps);
    expect(publish).toContain("sha256sum --check");
    expect(publish).toContain("magnt.tgz");
    expect(publish).not.toContain("npm publish");
  });
});

describe("plugin manifests", () => {
  it("packages the plugin files", async () => {
    const pkg = (await readJson("package.json")) as { files: string[] };
    expect(pkg.files).toEqual(
      expect.arrayContaining([
        ...pluginManifests,
        codexServer,
        ".cursor-plugin/skills",
        "mcp.json",
        "skills",
      ]),
    );
  });

  it.each([
    ".claude-plugin/marketplace.json",
    ".agents/plugins/marketplace.json",
  ])("installs the plugin in %s from this repository", async (path) => {
    expect(await readJson(path)).toMatchObject({
      plugins: [
        {
          source: {
            source: "url",
            url: "https://github.com/heldworld/magnt.git",
          },
        },
      ],
    });
  });

  it("ships the committed skill, whose commands are pinned to the release", async () => {
    const version = await packageVersion();
    for (const path of [
      ".claude-plugin/plugin.json",
      ".codex-plugin/plugin.json",
    ])
      expect(await readJson(path)).toMatchObject({
        version,
        skills: "./.cursor-plugin/skills",
      });
    expect(await readJson(".codex-plugin/plugin.json")).toMatchObject({
      mcpServers: `./${codexServer}`,
    });
    expect(await readFile(cursorSkill, "utf8")).toContain(
      `npx -y ${releasePackageUrl(version)}`,
    );
  });

  it.each(serverDeclarations)(
    "starts the pinned release from %s",
    async (path) => {
      expect(await readJson(path)).toMatchObject(
        pinnedServer(await packageVersion()),
      );
    },
  );

  it("declares the interface fields Codex plugin validation requires", async () => {
    const manifest = (await readJson(".codex-plugin/plugin.json")) as {
      interface: Record<string, unknown>;
    };

    for (const field of [
      "displayName",
      "shortDescription",
      "longDescription",
      "developerName",
      "category",
      "composerIcon",
      "logo",
    ])
      expect(manifest.interface[field]).toEqual(expect.stringMatching(/\S/u));
    expect(
      String(manifest.interface.shortDescription).length,
    ).toBeLessThanOrEqual(30);
    expect(manifest.interface.capabilities).toEqual(
      expect.arrayContaining([expect.stringMatching(/\S/u)]),
    );
    expect(manifest.interface.defaultPrompt).toEqual(
      expect.arrayContaining([expect.stringMatching(/\S/u)]),
    );
  });

  it("allows Codex time to download the release on the first start", async () => {
    expect(await readJson(codexServer)).toMatchObject({
      mcpServers: { magnt: { startup_timeout_sec: 120 } },
    });
  });
});

it("moves every release pin to the new version", async () => {
  const root = await createTestTempDirectory("magnt-set-version-");
  const files = [
    "package.json",
    "package-lock.json",
    ".nvmrc",
    "scripts",
    "src",
    ".agents",
    ".claude-plugin",
    ".codex-plugin",
    ".cursor-plugin",
    "mcp.json",
    "docs/getting-started/installation.md",
    "examples/github-actions/magnt-analysis.yml",
    "website/public/get-started/index.html",
  ];
  for (const path of files) {
    await mkdir(dirname(join(root, path)), { recursive: true });
    await cp(path, join(root, path), { recursive: true });
  }
  await symlink(
    resolve("node_modules"),
    join(root, "node_modules"),
    "junction",
  );
  const previous = await packageVersion();
  const next = "99.1.0-rc.1";
  await execFileAsync(
    process.execPath,
    [join(root, "scripts/set-version.mjs"), next],
    { cwd: root },
  );
  const updated = (path: string) => readFile(join(root, path), "utf8");
  for (const path of [
    ...serverDeclarations,
    cursorSkill,
    "docs/getting-started/installation.md",
    "examples/github-actions/magnt-analysis.yml",
    "website/public/get-started/index.html",
  ]) {
    const content = await updated(path);
    expect(content, path).toContain(releasePackageUrl(next));
    expect(content, path).not.toContain(releasePackageUrl(previous));
  }
  for (const path of ["package.json", ...pluginManifests])
    expect(JSON.parse(await updated(path)), path).toMatchObject({
      version: next,
    });
  expect(await updated("src/generatedPackageMetadata.ts")).toContain(
    `version: "${next}"`,
  );
});
