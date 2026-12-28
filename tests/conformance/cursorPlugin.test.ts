import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import {
  cursorMarketplaceInstallLinkIssues,
  cursorPluginBundleIssues,
  inspectCursorPluginBundle,
  syncCursorPluginSkill,
} from "../../scripts/lib/cursor-plugin-bundle.mjs";
import { createTestTempDirectory } from "../fixtures/temporaryDirectory.js";

const repositoryRoot = process.cwd();
const releases = "https://github.com/heldworld/magnt/releases";
const latest = `${releases}/latest/download/magnt.tgz`;
const pinned = (version: string) =>
  `${releases}/download/magnt-${version}/magnt.tgz`;
const packageJson = (version: string) => ({
  name: "magnt",
  version,
  repository: {
    type: "git",
    url: "git+https://github.com/heldworld/magnt.git",
  },
});

const authoredSkill = async (
  root: string,
  files: Readonly<Record<string, string>>,
) => {
  await writeFile(
    join(root, "package.json"),
    JSON.stringify(packageJson("9.9.9")),
  );
  for (const [path, content] of Object.entries(files)) {
    const target = join(root, ".agents/skills/reverse-engineer-anything", path);
    await mkdir(join(target, ".."), { recursive: true });
    await writeFile(target, content);
  }
};

describe("Cursor plugin", () => {
  it("ships the skill and the server of the pinned release", async () => {
    const inspected = await inspectCursorPluginBundle(repositoryRoot);
    expect(inspected.issues).toEqual([]);
    expect(inspected.packageVersion).toBe(inspected.manifest.version);
    expect(inspected.mcp.mcpServers.magnt).toEqual({
      command: "npx",
      args: ["-y", pinned(inspected.packageVersion), "mcp"],
    });
  });

  it("keeps the committed skill synchronized with the authored skill", async () => {
    await expect(
      syncCursorPluginSkill({ root: repositoryRoot, check: true }),
    ).resolves.toBeUndefined();
  });

  it("pins one-off commands but leaves installation on the latest release", async () => {
    const root = await createTestTempDirectory("rea-cursor-plugin-pin-");
    await authoredSkill(root, {
      "SKILL.md": [
        "---",
        "name: reverse-engineer-anything",
        "description: Use magnt",
        "---",
        "",
        `Run \`npm install --global ${latest}\` to install.`,
        `Run \`npx -y ${latest} inspect-artifact setup.bin\`.`,
        `Use \`npx -y ${latest}\` when no CLI is installed.`,
        "Keep https://example.org/latest/download/magnt.tgz unrelated.",
        "",
      ].join("\n"),
    });
    await syncCursorPluginSkill({ root, check: false });
    const shipped = await readFile(
      join(root, ".cursor-plugin/skills/reverse-engineer-anything/SKILL.md"),
      "utf8",
    );
    expect(shipped).toContain(`npm install --global ${latest}\``);
    expect(shipped).toContain(
      `npx -y ${pinned("9.9.9")} inspect-artifact setup.bin`,
    );
    expect(shipped).toContain(`npx -y ${pinned("9.9.9")}\` when`);
    expect(shipped).toContain("https://example.org/latest/download/magnt.tgz");
    await expect(
      syncCursorPluginSkill({ root, check: true }),
    ).resolves.toBeUndefined();
  });

  it("does not publish an MCP-only Cursor install link", async () => {
    const documents = await Promise.all(
      [
        "README.md",
        "docs/getting-started/installation.md",
        ".cursor-plugin/plugin.json",
        "mcp.json",
      ].map(async (path) => ({
        path,
        text: await readFile(join(repositoryRoot, path), "utf8"),
      })),
    );
    expect(cursorMarketplaceInstallLinkIssues(documents)).toEqual([]);
  });

  it("reports each drifted manifest field without accepting a partial server", () => {
    const aligned = {
      manifest: {
        name: "magnt",
        version: "6.8.0",
        description: "Reverse engineer anything",
        author: { name: "heldworld" },
        repository: "https://github.com/heldworld/magnt",
        license: "MIT",
        keywords: ["magnt"],
        skills: ".cursor-plugin/skills",
        logo: "assets/magnt-plugin.png",
      },
      mcp: {
        mcpServers: {
          magnt: {
            command: "npx",
            args: ["-y", pinned("6.8.0"), "mcp"],
          },
        },
      },
      packageJson: packageJson("6.8.0"),
      logoExists: true,
      skillNames: ["reverse-engineer-anything"],
      skillFrontmatter: {
        name: "reverse-engineer-anything",
        description: "Use magnt",
      },
    };
    expect(cursorPluginBundleIssues(aligned)).toEqual([]);
    expect(
      cursorPluginBundleIssues({
        ...aligned,
        skillContent: `Setup notes: npx -y ${latest} inspect-artifact setup.bin`,
      }).map(({ field }) => field),
    ).toEqual(["skill.specifier"]);
    expect(
      cursorPluginBundleIssues({
        ...aligned,
        skillContent: `npm install --global ${latest}; other-package@latest`,
      }),
    ).toEqual([]);

    expect(
      cursorPluginBundleIssues({
        ...aligned,
        manifest: { ...aligned.manifest, name: "other", mcpServers: {} },
        mcp: {
          mcpServers: {
            magnt: { command: "node", args: ["dist/mcp/main.js"] },
          },
        },
        logoExists: false,
        skillNames: ["magnt-tool-design", "reverse-engineer-anything"],
      }).map(({ field }) => field),
    ).toEqual([
      "name",
      "mcpServers",
      "logo.file",
      "mcp.args",
      "skills.entries",
    ]);
  });

  it("fails closed when the synced skill is missing, edited, or extended", async () => {
    const root = await createTestTempDirectory("rea-cursor-plugin-skill-");
    await authoredSkill(root, {
      "SKILL.md":
        "---\nname: reverse-engineer-anything\ndescription: Use magnt\n---\n\n# magnt\n",
      "references/guide.md": "# Guide\n",
    });
    await syncCursorPluginSkill({ root, check: false });
    const skill = join(
      root,
      ".cursor-plugin/skills/reverse-engineer-anything/SKILL.md",
    );
    expect(await readFile(skill, "utf8")).toBe(
      "---\nname: reverse-engineer-anything\ndescription: Use magnt\n---\n\n# magnt\n",
    );
    await expect(
      syncCursorPluginSkill({ root, check: true }),
    ).resolves.toBeUndefined();
    await writeFile(skill, "edited\n");
    await expect(
      syncCursorPluginSkill({ root, check: true }),
    ).rejects.toMatchObject({ code: "cursor_plugin_skill_stale" });
    await syncCursorPluginSkill({ root, check: false });
    await writeFile(
      join(
        root,
        ".cursor-plugin/skills/reverse-engineer-anything/references/extra.md",
      ),
      "extra\n",
    );
    await expect(
      syncCursorPluginSkill({ root, check: true }),
    ).rejects.toMatchObject({ code: "cursor_plugin_skill_inventory" });
  });
});
