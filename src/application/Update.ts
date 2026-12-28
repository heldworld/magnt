import { gt, valid } from "semver";

import { PRODUCT_IDENTITY, releasePackageUrl } from "../identity.js";
import type { ReleaseLookupFailure } from "./LatestRelease.js";
import type { Result } from "../domain/result.js";
import type { OptionalProviderReadiness } from "../domain/OptionalProviderReadiness.js";
import {
  unresolvedMaintenanceClients,
  unresolvedMaintenanceRemediation,
  type IntegrationMaintenance,
} from "./UpdateMaintenance.js";
import { errorMessage } from "../kernel/errorMessage.js";

export interface NpmInstallation {
  readonly manager: "npm";
  readonly prefix: string;
  readonly packageRoot: string;
}

export interface BunInstallation {
  readonly manager: "bun";
  readonly globalDirectory: string;
  readonly packageRoot: string;
}

export type UpdateInstallation = NpmInstallation | BunInstallation;

export type UpdateOutput = "human" | "structured";

export interface UpdateHost {
  readonly releasesUrl?: string;
  installation(): Promise<
    UpdateInstallation | { readonly manager: "nix" } | undefined
  >;
  latestVersion(): Promise<Result<string, ReleaseLookupFailure>>;
  installVersion(
    installation: UpdateInstallation,
    version: string,
    output: UpdateOutput,
  ): Promise<Result<void, string>>;
  installedVersion(
    installation: UpdateInstallation,
  ): Promise<Result<string, string>>;
  planMaintenance(
    installation: UpdateInstallation,
  ): Promise<IntegrationMaintenance>;
  optionalProviderReadiness(
    installation: UpdateInstallation,
  ): Promise<readonly OptionalProviderReadiness[]>;
  close?(): Promise<string | undefined>;
}

export type UpdateResult = (
  | {
      readonly status: "current";
      readonly currentVersion: string;
      readonly latestVersion: string;
      readonly installMethod: UpdateInstallation["manager"] | "unknown";
      readonly optionalProviderReadiness?: readonly OptionalProviderReadiness[];
    }
  | {
      readonly status: "updated";
      readonly previousVersion: string;
      readonly latestVersion: string;
      readonly installedVersion: string;
      readonly installMethod: UpdateInstallation["manager"];
      readonly command: readonly string[];
      readonly maintenance: IntegrationMaintenance;
      readonly optionalProviderReadiness: readonly OptionalProviderReadiness[];
      readonly remediation: string;
    }
  | {
      readonly status: "failed";
      readonly currentVersion: string;
      readonly latestVersion: string | null;
      readonly reason:
        | "managed-installation"
        | "unknown-install-method"
        | "version-check"
        | "install"
        | "verification";
      readonly installedVersion?: string;
      readonly remediation: string;
    }
) & { readonly cleanupFailure?: string };

export const GLOBAL_NPM_OPTIONS = ["--global", "--workspaces=false"] as const;

export const updateInstallCommand = (
  installation: UpdateInstallation,
  version: string,
  releases?: string,
): readonly string[] => {
  const release = releasePackageUrl(version, releases);
  const manager = installation.manager;
  switch (manager) {
    case "npm":
      return [
        "npm",
        "install",
        ...GLOBAL_NPM_OPTIONS,
        "--ignore-scripts",
        "--prefix",
        installation.prefix,
        release,
      ];
    case "bun":
      return ["bun", "add", "--global", "--ignore-scripts", release];
    default: {
      const exhaustive: never = manager;
      throw new TypeError(
        `Unhandled installation manager: ${String(exhaustive)}`,
      );
    }
  }
};

const versionCheckRemediation = (
  release: Result<string, ReleaseLookupFailure>,
): string => {
  if (release.ok)
    return `magnt received invalid version metadata. Check the installed version and ${PRODUCT_IDENTITY.releasesUrl}, then rerun magnt update.`;
  const { kind, detail } = release.error;
  switch (kind) {
    case "unpublished":
      return `There is no magnt release to update to yet: ${detail}. Releases appear at ${PRODUCT_IDENTITY.releasesUrl}.`;
    case "unavailable":
      return `magnt could not look up the latest release: ${detail}. Check your network connection and access to ${PRODUCT_IDENTITY.releasesUrl}, then rerun magnt update.`;
    case "invalid-metadata":
      return `magnt could not read the latest release: ${detail}. Check ${PRODUCT_IDENTITY.releasesUrl}, then rerun magnt update.`;
    default: {
      const exhaustive: never = kind;
      throw new TypeError(
        `Unhandled release lookup failure: ${String(exhaustive)}`,
      );
    }
  }
};

export const runUpdate = async (
  currentVersion: string,
  host: UpdateHost,
  output: UpdateOutput = "human",
): Promise<UpdateResult> => {
  let result: UpdateResult | undefined;
  let primaryFailure: unknown;
  let failed = false;
  try {
    result = await runUpdateWorkflow(currentVersion, host, output);
  } catch (cause: unknown) {
    failed = true;
    primaryFailure = cause;
  }
  let cleanupFailure: string | undefined;
  try {
    cleanupFailure = await host.close?.();
  } catch (cause: unknown) {
    cleanupFailure = `Update resource cleanup failed: ${errorMessage(cause)}`;
  }
  if (failed) {
    if (cleanupFailure !== undefined)
      throw new AggregateError(
        [primaryFailure, new Error(cleanupFailure)],
        "Update failed and its resource cleanup remains incomplete.",
        { cause: primaryFailure },
      );
    throw primaryFailure;
  }
  if (result === undefined) throw new Error("Update result was not produced.");
  return cleanupFailure === undefined ? result : { ...result, cleanupFailure };
};

const runUpdateWorkflow = async (
  currentVersion: string,
  host: UpdateHost,
  output: UpdateOutput,
): Promise<UpdateResult> => {
  const installation = await host.installation();
  if (installation?.manager === "nix")
    return {
      status: "failed",
      currentVersion,
      latestVersion: null,
      reason: "managed-installation",
      remediation:
        "Nix manages this copy of magnt. Update the Nix profile or configuration that installed it, then run magnt setup to refresh your agents.",
    };
  const release = await host.latestVersion();
  const latestVersion = release.ok ? release.value : null;
  const targetVersion = release.ok ? valid(release.value) : null;
  if (!release.ok || valid(currentVersion) === null || targetVersion === null)
    return {
      status: "failed",
      currentVersion,
      latestVersion,
      reason: "version-check",
      remediation: versionCheckRemediation(release),
    };
  if (!gt(targetVersion, currentVersion))
    return {
      status: "current",
      currentVersion,
      latestVersion: targetVersion,
      installMethod: installation?.manager ?? "unknown",
      ...(installation === undefined
        ? {}
        : {
            optionalProviderReadiness:
              await host.optionalProviderReadiness(installation),
          }),
    };
  if (installation === undefined)
    return {
      status: "failed",
      currentVersion,
      latestVersion: targetVersion,
      reason: "unknown-install-method",
      remediation: [
        "magnt could not confirm how this copy was installed. The update stopped before installation.",
        `If you set up magnt with npx, run npm install --global ${PRODUCT_IDENTITY.packageSpecifier} to get the latest version, then run magnt setup to refresh your agents.`,
        'If you used the Linux curl installer, run npm_config_prefix="$HOME/.local" magnt update. Use the prefix you installed magnt into if it differs from $HOME/.local.',
        "You can ask your agent to run the command. For other installations, update with the tool you originally used.",
      ].join(" "),
    };
  const installed = await host.installVersion(
    installation,
    targetVersion,
    output,
  );
  if (!installed.ok)
    return {
      status: "failed",
      currentVersion,
      latestVersion: targetVersion,
      reason: "install",
      remediation: `magnt could not install ${targetVersion} in ${installation.manager === "npm" ? installation.prefix : installation.globalDirectory}: ${installed.error}. Repair this ${installation.manager} installation, then rerun magnt update.`,
    };
  const verified = await host.installedVersion(installation);
  if (!verified.ok || verified.value !== targetVersion)
    return {
      status: "failed",
      currentVersion,
      latestVersion: targetVersion,
      reason: "verification",
      ...(verified.ok ? { installedVersion: verified.value } : {}),
      remediation: `${installation.manager} completed, but magnt could not verify ${targetVersion} in ${installation.packageRoot}: ${verified.ok ? `the executable reported ${verified.value}` : verified.error}. The installation may have changed; repair it before retrying.`,
    };
  const maintenance = await host.planMaintenance(installation);
  const optionalProviderReadiness =
    await host.optionalProviderReadiness(installation);
  const unresolved = unresolvedMaintenanceClients(maintenance);
  const unresolvedNotice =
    maintenance.status === "unavailable" || unresolved.length === 0
      ? ""
      : ` ${unresolvedMaintenanceRemediation(unresolved)}`;
  return {
    status: "updated",
    previousVersion: currentVersion,
    latestVersion: targetVersion,
    installedVersion: verified.value,
    installMethod: installation.manager,
    command: updateInstallCommand(
      installation,
      targetVersion,
      host.releasesUrl,
    ),
    maintenance,
    optionalProviderReadiness,
    remediation: `${
      maintenance.status === "planned"
        ? "magnt is updated. Run the maintenance command to review and approve changes to existing magnt integrations, then restart affected agents."
        : maintenance.status === "unavailable"
          ? "magnt is updated. Integration maintenance could not be planned; inspect the maintenance diagnostic before changing configuration."
          : "magnt is updated. Restart agents running this installation to load the new version."
    }${unresolvedNotice}`,
  };
};
