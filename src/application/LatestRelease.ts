import { valid } from "semver";

import { err, ok, type Result } from "../domain/result.js";
import { PRODUCT_IDENTITY, RELEASE_TAG_PREFIX } from "../identity.js";
import { errorMessage } from "../kernel/errorMessage.js";

export const RELEASES_URL_VARIABLE = "MAGNT_RELEASES_URL";

const LOOKUP_TIMEOUT_MS = 10_000;
const RELEASE_TAG_PATH = "/releases/tag/";

export type ReleaseLookupFailure = {
  readonly kind: "unavailable" | "unpublished" | "invalid-metadata";
  readonly detail: string;
};

export const releasesUrl = (
  environment: Readonly<Record<string, string | undefined>>,
): string =>
  (environment[RELEASES_URL_VARIABLE] || PRODUCT_IDENTITY.releasesUrl).replace(
    /\/+$/u,
    "",
  );

const releasedVersion = (
  location: string,
): Result<string, ReleaseLookupFailure> => {
  const { pathname } = new URL(location);
  const start = pathname.lastIndexOf(RELEASE_TAG_PATH);
  if (start === -1)
    return err({
      kind: "unpublished",
      detail: "the repository has no published release",
    });
  const tag = decodeURIComponent(
    pathname.slice(start + RELEASE_TAG_PATH.length),
  );
  const version = tag.startsWith(RELEASE_TAG_PREFIX)
    ? valid(tag.slice(RELEASE_TAG_PREFIX.length))
    : null;
  return version === null
    ? err({
        kind: "invalid-metadata",
        detail: `the latest release tag ${JSON.stringify(tag)} does not name a magnt version`,
      })
    : ok(version);
};

export const latestReleaseVersion = async (
  releases: string,
): Promise<Result<string, ReleaseLookupFailure>> => {
  const url = `${releases}/latest`;
  try {
    const response = await fetch(url, {
      method: "HEAD",
      redirect: "manual",
      signal: AbortSignal.timeout(LOOKUP_TIMEOUT_MS),
    });
    const location = response.headers.get("location");
    if (location === null)
      return err({
        kind: "unavailable",
        detail: `${url} returned HTTP ${String(response.status)}`,
      });
    return releasedVersion(new URL(location, url).href);
  } catch (cause: unknown) {
    return err({ kind: "unavailable", detail: errorMessage(cause) });
  }
};
