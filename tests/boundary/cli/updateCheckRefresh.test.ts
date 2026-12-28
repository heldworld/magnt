import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { expect } from "vitest";

import { PRODUCT_IDENTITY } from "../../../src/identity.js";
import {
  releaseLocation,
  startReleaseServer,
} from "../../support/releaseServer.js";
import { cliTest } from "../../support/cli/cliFixture.js";
import {
  createTestWorkspace,
  removeTestWorkspace,
} from "../../support/workspace/workspaceFixture.js";

const cacheFile = (root: string) =>
  `${root}/incur/updates/${encodeURIComponent(PRODUCT_IDENTITY.packageName)}.json`;

cliTest.for(["", "/"])(
  "the detached update check uses MAGNT_RELEASES_URL with suffix %j and records the latest version before installation",
  async (suffix, { cli }) => {
    const workspace = await createTestWorkspace("rea-update-check-");
    const releases = await startReleaseServer(() => ({
      location: releaseLocation("999.1.0"),
    }));
    try {
      const result = await cli.run({
        arguments: ["--incur-update-check", "--update"],
        freshProcess: true,
        environment: {
          ...workspace.environment,
          XDG_CACHE_HOME: workspace.path("cache"),
          npm_config_cache: workspace.path("npm-cache"),
          npm_config_prefix: workspace.path("npm-prefix"),
          MAGNT_RELEASES_URL: releases.url + suffix,
          NODE_USE_ENV_PROXY: "1",
          HTTPS_PROXY: "http://127.0.0.1:9/",
          NO_PROXY: "127.0.0.1",
        },
      });
      expect(result).toMatchObject({ exitCode: 0, stdout: "", stderr: "" });
      expect(releases.requests).toEqual(["HEAD /releases/latest"]);
      const cache = JSON.parse(
        await readFile(cacheFile(workspace.path("cache")), "utf8"),
      ) as { readonly checkedAt: unknown; readonly latest: unknown };
      expect(cache).toEqual({
        releasesKey: createHash("sha256").update(releases.url).digest("hex"),
        checkedAt: expect.any(Number),
        latest: "999.1.0",
      });
    } finally {
      await removeTestWorkspace(workspace.root);
    }
  },
);

cliTest(
  "an unreachable release host leaves the update cache unwritten and the check silent",
  async ({ cli }) => {
    const workspace = await createTestWorkspace("rea-update-check-");
    try {
      const result = await cli.run({
        arguments: ["--incur-update-check"],
        freshProcess: true,
        environment: {
          ...workspace.environment,
          XDG_CACHE_HOME: workspace.path("cache"),
          MAGNT_RELEASES_URL: "http://127.0.0.1:9/",
        },
      });
      expect(result).toMatchObject({ exitCode: 0, stdout: "", stderr: "" });
      await expect(
        readFile(cacheFile(workspace.path("cache")), "utf8"),
      ).rejects.toMatchObject({ code: "ENOENT" });
    } finally {
      await removeTestWorkspace(workspace.root);
    }
  },
);
