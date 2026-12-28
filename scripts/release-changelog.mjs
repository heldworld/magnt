#!/usr/bin/env node
import { readFile } from "node:fs/promises";

const [version, ...extra] = process.argv.slice(2);
if (version === undefined || extra.length > 0)
  throw new Error("Usage: node scripts/release-changelog.mjs VERSION");
const changelog = await readFile(
  new URL("../CHANGELOG.md", import.meta.url),
  "utf8",
);
const section = changelog
  .split(/^(?=## )/mu)
  .find((candidate) =>
    [`## ${version}`, `## [${version}]`].some(
      (heading) =>
        candidate.startsWith(heading) &&
        /^\s/u.test(candidate.slice(heading.length).replace(/^\([^)]*\)/u, "")),
    ),
  );
if (section === undefined)
  throw new Error(`CHANGELOG.md has no "## ${version}" section`);
const RELEASE_BODY_CHARACTERS = 100_000;
const notes = section.slice(section.indexOf("\n") + 1).trim();
const end = notes.lastIndexOf("\n\n", RELEASE_BODY_CHARACTERS);
process.stdout.write(
  notes.length <= RELEASE_BODY_CHARACTERS
    ? `${notes}\n`
    : `${notes.slice(0, end)}\n\nThe rest of this release is in CHANGELOG.md.\n`,
);
