import { PACKAGE_METADATA } from "./generatedPackageMetadata.js";

const REPOSITORY_URL = `https://github.com/${PACKAGE_METADATA.repository}`;
const RELEASES_URL = `${REPOSITORY_URL}/releases`;

export const RELEASE_TAG_PREFIX = `${PACKAGE_METADATA.name}-`;

export const releasePackageUrl = (
  version: string,
  releases: string = RELEASES_URL,
): string =>
  `${releases}/download/${RELEASE_TAG_PREFIX}${version}/${PACKAGE_METADATA.name}.tgz`;

const REGISTRATION_PACKAGE = releasePackageUrl(PACKAGE_METADATA.version);

export const PRODUCT_IDENTITY = {
  displayName: "magnt",
  packageName: PACKAGE_METADATA.name,
  repositoryUrl: REPOSITORY_URL,
  releasesUrl: RELEASES_URL,
  packageSpecifier: `${RELEASES_URL}/latest/download/${PACKAGE_METADATA.name}.tgz`,
  registrationPackageSpecifier: REGISTRATION_PACKAGE,
  packageVersion: PACKAGE_METADATA.version,
  cliBinary: "magnt",
  mcpCommand: `npx -y ${REGISTRATION_PACKAGE} mcp`,
  mcpServerKey: "magnt",
  skillName: "reverse-engineer-anything",
  skillVersion: PACKAGE_METADATA.skillVersion,
  configFileName: "magnt.json",
} as const;

export const SDK_IDENTITY = {
  server: PACKAGE_METADATA.serverSdkVersion,
  client_test: PACKAGE_METADATA.clientSdkVersion,
  core: PACKAGE_METADATA.coreSdkVersion,
} as const;
