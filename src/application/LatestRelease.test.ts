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
    "https://github.com/heldworld/magnt/releases",
  );
  expect(releasePackageUrl("8.0.0-rc.1")).toBe(
    "https://github.com/heldworld/magnt/releases/download/magnt-8.0.0-rc.1/magnt.tgz",
  );
  expect(releasesUrl({})).toBe(PRODUCT_IDENTITY.releasesUrl);
  expect(
    releasesUrl({ MAGNT_RELEASES_URL: "https://mirror.test/magnt/" }),
  ).toBe("https://mirror.test/magnt");
});

it("reads the version from the latest-release redirect", async () => {
  const server = await startReleaseServer(() => ({
    location: releaseLocation("8.1.0"),
  }));
  expect(await latestReleaseVersion(server.url)).toEqual(ok("8.1.0"));
  expect(server.requests).toEqual(["HEAD /releases/latest"]);
});

it("follows a renamed repository to its latest release", async () => {
  const server = await startReleaseServer((path) => ({
    location: path.startsWith("/renamed/")
      ? releaseLocation("8.1.0")
      : "/renamed/releases/latest",
  }));
  expect(await latestReleaseVersion(server.url)).toEqual(ok("8.1.0"));
  expect(server.requests).toEqual([
    "HEAD /releases/latest",
    "HEAD /renamed/releases/latest",
  ]);
});

it("stops following a repository that keeps redirecting", async () => {
  const server = await startReleaseServer(() => ({
    location: "/releases/latest",
  }));
  expect(await latestReleaseVersion(server.url)).toEqual(
    err({
      kind: "unavailable",
      detail: `${server.url}/latest redirected too many times`,
    }),
  );
  expect(server.requests).toHaveLength(4);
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
      detail: 'the latest release tag "nightly" does not name a magnt version',
    },
  ],
  [
    "a malformed version",
    { location: `/releases/tag/${RELEASE_TAG_PREFIX}8.1` },
    {
      kind: "invalid-metadata",
      detail: `the latest release tag "${RELEASE_TAG_PREFIX}8.1" does not name a magnt version`,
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
