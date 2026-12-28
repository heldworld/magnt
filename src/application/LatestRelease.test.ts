import { expect, it } from "vitest";

import { err, ok } from "../domain/result.js";
import {
  releaseLocation,
  startReleaseServer,
} from "../../tests/support/releaseServer.js";
import {
  PRODUCT_IDENTITY,
  RELEASE_TAG_PREFIX,
  releasePackageUrl,
} from "../identity.js";
import { latestReleaseVersion, releasesUrl } from "./LatestRelease.js";

it("installs and updates from the repository named in package.json", () => {
  expect(PRODUCT_IDENTITY.releasesUrl).toBe(
    "https://github.com/heldworld/rea/releases",
  );
  expect(releasePackageUrl("8.0.0-rc.1")).toBe(
    "https://github.com/heldworld/rea/releases/download/rea-agents-8.0.0-rc.1/rea-agents-8.0.0-rc.1.tgz",
  );
  expect(releasesUrl({})).toBe(PRODUCT_IDENTITY.releasesUrl);
  expect(releasesUrl({ REA_RELEASES_URL: "https://mirror.test/rea/" })).toBe(
    "https://mirror.test/rea",
  );
});

it("reads the version from the latest-release redirect", async () => {
  const server = await startReleaseServer(() => ({
    location: releaseLocation("8.1.0"),
  }));
  expect(await latestReleaseVersion(server.url)).toEqual(ok("8.1.0"));
  expect(server.requests).toEqual(["HEAD /releases/latest"]);
});

it.each([
  [
    "a repository without releases",
    { location: "/releases" },
    { kind: "unpublished", detail: "the repository has no published release" },
  ],
  [
    "a tag that names no version",
    { location: "/releases/tag/nightly" },
    {
      kind: "invalid-metadata",
      detail: 'the latest release tag "nightly" does not name a REA version',
    },
  ],
  [
    "a malformed version",
    { location: `/releases/tag/${RELEASE_TAG_PREFIX}8.1` },
    {
      kind: "invalid-metadata",
      detail: `the latest release tag "${RELEASE_TAG_PREFIX}8.1" does not name a REA version`,
    },
  ],
] as const)("reports %s", async (_label, reply, failure) => {
  const server = await startReleaseServer(() => reply);
  expect(await latestReleaseVersion(server.url)).toEqual(err(failure));
});

it("reports an HTTP failure and an unreachable host", async () => {
  const server = await startReleaseServer(() => ({ status: 503 }));
  expect(await latestReleaseVersion(server.url)).toEqual(
    err({
      kind: "unavailable",
      detail: `${server.url}/latest returned HTTP 503`,
    }),
  );
  expect(await latestReleaseVersion("http://127.0.0.1:9")).toMatchObject({
    ok: false,
    error: { kind: "unavailable" },
  });
});
