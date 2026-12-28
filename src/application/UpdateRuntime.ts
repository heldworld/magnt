import { HOST_PLATFORM } from "../platform/HostPlatform.js";
import { realpath, stat } from "node:fs/promises";
import { homeDirectoryFromEnvironment } from "../config/homeDirectory.js";
import { absoluteCallerPath } from "../filesystem/callerPath.js";
import { join, posix, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { PRODUCT_IDENTITY } from "../identity.js";
import { ArtifactResourceScope } from "../resources/index.js";
import { err, ok } from "../domain/result.js";
import {
  GLOBAL_NPM_OPTIONS,
  updateInstallCommand,
  type BunInstallation,
  type NpmInstallation,
  type UpdateHost,
  type UpdateInstallation,
} from "./Update.js";
import { planIntegrationMaintenance } from "./UpdateMaintenance.js";
import { withoutPackageRunnerIdentity } from "./ClientRegistrationIdentity.js";
import { fridaBindingReadiness } from "../frida/FridaBindingReadiness.js";
import { latestReleaseVersion, releasesUrl } from "./LatestRelease.js";
import { UpdateCommandRunner } from "./UpdateCommandRunner.js";
import { errorMessage } from "../kernel/errorMessage.js";

export interface NpmInstallationHost {
  canonicalPath(path: string): Promise<string>;
  globalRoot(): Promise<string>;
  globalPrefix(): Promise<string>;
}

export interface BunInstallationHost {
  canonicalPath(path: string): Promise<string>;
  isFile(path: string): Promise<boolean>;
}

export const detectNpmInstallation = async (
  packageRoot: string,
  host: NpmInstallationHost,
): Promise<NpmInstallation | undefined> => {
  try {
    const canonicalPackageRoot = await host.canonicalPath(packageRoot);
    const npmRoot = await host.globalRoot();
    const globalPackageRoot = await host.canonicalPath(
      resolve(npmRoot, PRODUCT_IDENTITY.packageName),
    );
    if (canonicalPackageRoot !== globalPackageRoot) return undefined;

    const prefix = await host.globalPrefix();
    return prefix.length === 0
      ? undefined
      : { manager: "npm", prefix, packageRoot: canonicalPackageRoot };
  } catch (cause: unknown) {
    void cause;
    return undefined;
  }
};

const nonemptyEnvironment = (value: string | undefined): string | undefined =>
  value === undefined || value.length === 0 ? undefined : value;

export const bunGlobalDirectory = (
  environment: Readonly<NodeJS.ProcessEnv>,
  platform: NodeJS.Platform,
): string => {
  const explicit = nonemptyEnvironment(environment.BUN_INSTALL_GLOBAL_DIR);
  if (explicit !== undefined) return absoluteCallerPath(explicit);
  const installRoot = nonemptyEnvironment(environment.BUN_INSTALL);
  if (installRoot !== undefined)
    return resolve(installRoot, "install", "global");
  const cacheRoot =
    nonemptyEnvironment(environment.XDG_CACHE_HOME) ??
    homeDirectoryFromEnvironment(environment, platform);
  return resolve(cacheRoot, ".bun", "install", "global");
};

export const detectBunInstallation = async (
  packageRoot: string,
  globalDirectory: string,
  host: BunInstallationHost,
): Promise<BunInstallation | undefined> => {
  try {
    const canonicalPackageRoot = await host.canonicalPath(packageRoot);
    const canonicalGlobalDirectory = await host.canonicalPath(globalDirectory);
    const globalPackageRoot = await host.canonicalPath(
      join(
        canonicalGlobalDirectory,
        "node_modules",
        PRODUCT_IDENTITY.packageName,
      ),
    );
    if (
      canonicalPackageRoot !== globalPackageRoot ||
      !(await host.isFile(join(canonicalGlobalDirectory, "package.json")))
    )
      return undefined;
    return {
      manager: "bun",
      globalDirectory: canonicalGlobalDirectory,
      packageRoot: canonicalPackageRoot,
    };
  } catch (cause: unknown) {
    void cause;
    return undefined;
  }
};

const isFile = async (path: string): Promise<boolean> => {
  try {
    return (await stat(path)).isFile();
  } catch (cause: unknown) {
    void cause;
    return false;
  }
};

const packageManagerContext = (
  installation: UpdateInstallation | undefined,
  environment: Readonly<NodeJS.ProcessEnv>,
): {
  readonly environment: Readonly<NodeJS.ProcessEnv>;
  readonly workingDirectory: string | undefined;
} =>
  installation?.manager === "bun"
    ? {
        environment: {
          ...environment,
          BUN_INSTALL_GLOBAL_DIR: installation.globalDirectory,
        },
        workingDirectory: installation.globalDirectory,
      }
    : { environment, workingDirectory: undefined };

export const systemUpdateHost = (
  packageRoot = fileURLToPath(new URL("../..", import.meta.url)),
  home: string | undefined = undefined,
  environment: Readonly<NodeJS.ProcessEnv> = process.env,
  platform: NodeJS.Platform = HOST_PLATFORM.platform,
): UpdateHost => {
  const resources = new ArtifactResourceScope();
  const commands = new UpdateCommandRunner();
  const releases = releasesUrl(environment);
  const requireOutput = async (command: readonly string[]): Promise<string> => {
    const result = await commands.runProbe(command, environment);
    if (!result.ok) throw new Error(result.error.detail);
    return result.value;
  };
  return {
    installation: async () => {
      if (
        platform === "linux" &&
        posix.normalize(packageRoot).startsWith("/nix/store/")
      )
        return { manager: "nix" };
      return (
        (await detectBunInstallation(
          packageRoot,
          bunGlobalDirectory(environment, platform),
          { canonicalPath: realpath, isFile },
        )) ??
        detectNpmInstallation(packageRoot, {
          canonicalPath: realpath,
          globalRoot: () =>
            requireOutput(["npm", "root", ...GLOBAL_NPM_OPTIONS]),
          globalPrefix: () =>
            requireOutput(["npm", "prefix", ...GLOBAL_NPM_OPTIONS]),
        })
      );
    },
    releasesUrl: releases,
    latestVersion: () => latestReleaseVersion(releases),
    installVersion: async (installation, version, output) => {
      const context = packageManagerContext(installation, environment);
      const result = await commands.runInstall(
        updateInstallCommand(installation, version, releases),
        context.environment,
        output,
        context.workingDirectory,
      );
      return result.ok ? ok(undefined) : result;
    },
    installedVersion: async (installation) => {
      const result = await commands.runProbe(
        [
          process.execPath,
          join(installation.packageRoot, "scripts", "magnt.mjs"),
          "--version",
        ],
        environment,
      );
      return result.ok ? result : err(result.error.detail);
    },
    optionalProviderReadiness: async (installation) => [
      await fridaBindingReadiness(
        installation.packageRoot,
        installation.manager,
        withoutPackageRunnerIdentity(environment, platform),
      ),
    ],
    planMaintenance: (installation) =>
      planIntegrationMaintenance(
        home ?? homeDirectoryFromEnvironment(environment, platform),
        join(installation.packageRoot, "scripts", "magnt.mjs"),
        environment,
        async (command) => {
          const result = await commands.runProbe(command, environment);
          return result.ok ? result : err(result.error.detail);
        },
        { platform, resources },
      ),
    close: async () => {
      const results = await Promise.allSettled([
        commands.close(),
        resources.close(),
      ]);
      const failures = results.flatMap((result) =>
        result.status === "rejected" ? [errorMessage(result.reason)] : [],
      );
      return failures.length === 0
        ? undefined
        : `Update resource cleanup failed: ${failures.join("; ")}`;
    },
  };
};
