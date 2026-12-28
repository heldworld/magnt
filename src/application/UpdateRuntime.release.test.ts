import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { expect, it, vi } from "vitest";

import { createTestTempDirectory } from "../../tests/fixtures/temporaryDirectory.js";
import {
  releaseLocation,
  startReleaseServer,
} from "../../tests/support/releaseServer.js";
import { ok } from "../domain/result.js";
import { PRODUCT_IDENTITY } from "../identity.js";
import { UpdateCommandRunner } from "./UpdateCommandRunner.js";
import { runUpdate } from "./Update.js";
import { systemUpdateHost } from "./UpdateRuntime.js";

it("directs a Nix store installation back to its owner before probing package managers", async () => {
  const probe = vi
    .spyOn(UpdateCommandRunner.prototype, "runProbe")
    .mockResolvedValue(ok("9.9.9"));
  try {
    const host = systemUpdateHost(
      "/nix/store/0123456789abcdfghijklmnpqrsvwxyz-rea-agents-7.1.0/lib/rea-agents/",
      "/fixture",
      {},
      "linux",
    );
    expect(await runUpdate("7.1.0", host)).toMatchObject({
      status: "failed",
      reason: "managed-installation",
      latestVersion: null,
      remediation: expect.stringContaining("Nix"),
    });
    expect(probe).not.toHaveBeenCalled();
  } finally {
    probe.mockRestore();
  }
});

it.each(["/nix/store-backup/rea", "/nix/store/../outside/rea"])(
  "does not identify a similar path as a Nix store installation (%s)",
  async (root) => {
    const host = systemUpdateHost(root, "/fixture", {}, "linux");
    try {
      expect(await host.installation()).toBeUndefined();
    } finally {
      await host.close?.();
    }
  },
);

it("disables workspace selection for both global npm installation probes", async () => {
  const prefix = await createTestTempDirectory("rea-npm-global-");
  const root = join(prefix, "node_modules");
  const packageRoot = join(root, PRODUCT_IDENTITY.packageName);
  await mkdir(packageRoot, { recursive: true });
  const host = systemUpdateHost(packageRoot, prefix, {
    BUN_INSTALL_GLOBAL_DIR: join(prefix, "bun"),
    npm_config_workspaces: "true",
    IN_NIX_SHELL: "pure",
  });
  const probe = vi
    .spyOn(UpdateCommandRunner.prototype, "runProbe")
    .mockResolvedValueOnce(ok(root))
    .mockResolvedValueOnce(ok(prefix));
  try {
    expect(await host.installation()).toMatchObject({ manager: "npm", prefix });
    expect(probe.mock.calls.map(([command]) => command)).toEqual([
      ["npm", "root", "--global", "--workspaces=false"],
      ["npm", "prefix", "--global", "--workspaces=false"],
    ]);
  } finally {
    probe.mockRestore();
    await host.close?.();
  }
});

it("looks up the latest release from the selected environment", async () => {
  const server = await startReleaseServer(() => ({
    location: releaseLocation("6.0.0"),
  }));
  const host = systemUpdateHost("/fixture/rea", "/fixture", {
    REA_RELEASES_URL: server.url,
  });
  try {
    expect(await host.latestVersion()).toEqual(ok("6.0.0"));
  } finally {
    await host.close?.();
  }
});
