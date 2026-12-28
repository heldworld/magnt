import {
  ghidraProjectPathSchema,
  ghidraProgramNameSchema,
} from "./ghidraExistingProject.js";
import { z } from "zod";
import { mcpInputBudgetSchema } from "./mcpInputBudget.js";
import { isAbsolute } from "node:path";

import {
  ConfigurationError,
  type ConfigurationSettingIssue,
} from "../domain/configurationErrors.js";
import { err, ok, type Result } from "../domain/result.js";
import { analysisProviderSelectorSchema } from "../domain/providerSelection.js";
import {
  ghidraCompilerSpecIdSchema,
  ghidraLanguageIdSchema,
} from "./ghidraLanguageOverride.js";
import { ghidraDisabledAnalyzersSchema } from "./ghidraDisabledAnalyzers.js";
import { ghidraAnalyzerOptionsSchema } from "./ghidraAnalyzerOptions.js";
import {
  DEFAULT_SWIFTC_COMPILE_TIMEOUT_MS,
  providerStartupTimeoutSchema,
} from "./providerStartupTimeout.js";
import { mcpInputSchemaProfileSchema } from "./mcpInputSchemaProfile.js";
import { mcpOutputSchemaProfileSchema } from "./mcpOutputSchemaProfile.js";
import { mcpToolCatalogProfileSchema } from "./mcpToolCatalogProfile.js";
import { mcpResponseBudgetSchema } from "./mcpResponseBudget.js";
import { debuggerSessionLimitEnvironmentShape } from "./debuggerSessionLimits.js";
import {
  mcpDoctorDeadlineMsSchema,
  mcpFirstCatalogBudgetMsSchema,
  mcpInitializeBudgetMsSchema,
  mcpToolsListBudgetMsSchema,
} from "./mcpStartupBudgets.js";
import { mcpToolsListPageBytesSchema } from "./mcpToolsListPageBudget.js";
import { mcpToolFamiliesSchema } from "./mcpToolFamilies.js";
import { parseLoaderArgs, parseStringArray } from "./parsers.js";
import { processStartConfigurationSchema } from "./processStart.js";
import { parseJebMcpEndpoint } from "./jebMcpEndpoint.js";

const ghidraEnvironmentShape = {
  GHIDRA_INSTALL_DIR: z
    .string()
    .min(1)
    .refine(isAbsolute, "GHIDRA_INSTALL_DIR must be absolute")
    .optional(),
  JAVA_HOME: z
    .string()
    .min(1)
    .refine(isAbsolute, "JAVA_HOME must be absolute")
    .optional(),
  MAGNT_GHIDRA_NATIVEAOT_JAR: z
    .string()
    .min(1)
    .refine(isAbsolute, "MAGNT_GHIDRA_NATIVEAOT_JAR must be absolute")
    .optional(),
  MAGNT_GHIDRA_PROJECT_PATH: ghidraProjectPathSchema.optional(),
  MAGNT_GHIDRA_CHECKPOINT_DIR: z
    .string()
    .min(1)
    .refine(
      (value) => value.startsWith("/") && !value.includes("\0"),
      "must be an absolute POSIX directory path",
    )
    .optional(),
  MAGNT_GHIDRA_PROGRAM_NAME: ghidraProgramNameSchema.optional(),
  MAGNT_GHIDRA_LANGUAGE_ID: ghidraLanguageIdSchema.optional(),
  MAGNT_GHIDRA_COMPILER_SPEC_ID: ghidraCompilerSpecIdSchema.optional(),
  MAGNT_GHIDRA_DISABLED_ANALYZERS: ghidraDisabledAnalyzersSchema.optional(),
  MAGNT_GHIDRA_ANALYZER_OPTIONS: ghidraAnalyzerOptionsSchema.optional(),
  MAGNT_GHIDRA_SEED_FILE: z
    .string()
    .min(1)
    .refine(isAbsolute, "MAGNT_GHIDRA_SEED_FILE must be absolute")
    .optional(),
  MAGNT_GHIDRA_DIAGNOSTICS_DIR: z
    .string()
    .min(1)
    .refine(isAbsolute, "MAGNT_GHIDRA_DIAGNOSTICS_DIR must be absolute")
    .optional(),
};

const idaEnvironmentShape = {
  MAGNT_IDA_MCP_CONFIG: z
    .string()
    .min(1)
    .refine(isAbsolute, "MAGNT_IDA_MCP_CONFIG must be absolute")
    .optional(),
};

const binaryNinjaEnvironmentShape = {
  MAGNT_BINARY_NINJA_MCP_CONFIG: z
    .string()
    .min(1)
    .refine(isAbsolute, "MAGNT_BINARY_NINJA_MCP_CONFIG must be absolute")
    .optional(),
};

const environmentSchema = z.object({
  ...ghidraEnvironmentShape,
  ...idaEnvironmentShape,
  ...binaryNinjaEnvironmentShape,
  ...debuggerSessionLimitEnvironmentShape,
  MAGNT_ANALYSIS_PROVIDER: analysisProviderSelectorSchema.default("auto"),
  MAGNT_MCP_MAX_RESPONSE_BYTES: mcpResponseBudgetSchema.optional(),
  MAGNT_MCP_MAX_INPUT_ELEMENTS: mcpInputBudgetSchema.optional(),
  MAGNT_MCP_INITIALIZE_BUDGET_MS: mcpInitializeBudgetMsSchema.optional(),
  MAGNT_MCP_TOOLS_LIST_BUDGET_MS: mcpToolsListBudgetMsSchema.optional(),
  MAGNT_MCP_TOOLS_LIST_PAGE_BYTES: mcpToolsListPageBytesSchema.optional(),
  MAGNT_MCP_FIRST_CATALOG_BUDGET_MS: mcpFirstCatalogBudgetMsSchema.optional(),
  MAGNT_MCP_DOCTOR_DEADLINE_MS: mcpDoctorDeadlineMsSchema.optional(),
  MAGNT_MCP_INPUT_SCHEMA_PROFILE: mcpInputSchemaProfileSchema.optional(),
  MAGNT_MCP_TOOL_FAMILIES: mcpToolFamiliesSchema.optional(),
  MAGNT_MCP_OUTPUT_SCHEMA_PROFILE: mcpOutputSchemaProfileSchema.optional(),
  MAGNT_MCP_TOOL_CATALOG_PROFILE: mcpToolCatalogProfileSchema.optional(),
  MAGNT_JEB_MCP_URL: z
    .string()
    .superRefine((value, context) => {
      const parsed = parseJebMcpEndpoint(value);
      if (!parsed.ok)
        context.addIssue({
          code: "custom",
          message:
            typeof parsed.error.cause === "string"
              ? parsed.error.cause
              : parsed.error.message,
        });
    })
    .optional(),
  MAGNT_SWIFTC_COMPILE_TIMEOUT_MS: providerStartupTimeoutSchema.default(
    DEFAULT_SWIFTC_COMPILE_TIMEOUT_MS,
  ),
  MAGNT_ILSPY_CMD_PATH: z
    .string()
    .min(1)
    .refine(isAbsolute, "MAGNT_ILSPY_CMD_PATH must be absolute")
    .optional(),
  HOPPER_LAUNCHER_PATH: z.string().min(1).optional(),
  HOPPER_TARGET_PATH: z.string().min(1).optional(),
  HOPPER_TARGET_KIND: z.enum(["executable", "database"]).default("executable"),
  HOPPER_LOADER_ARGS_JSON: z.string().optional(),
  MAGNT_LOG_LEVEL: processStartConfigurationSchema.shape.MAGNT_LOG_LEVEL,
  MAGNT_REFERENCE_SECRET_PATTERNS_JSON: z.string().default("[]"),
});

const configurationSettingFromIssue = (issue: {
  readonly path: readonly PropertyKey[];
  readonly message: string;
  readonly code: string;
  readonly params?: Readonly<Record<string, unknown>> | undefined;
}): ConfigurationSettingIssue => {
  const setting = String(issue.path[0] ?? "environment");
  const constraint = issue.message;
  if (issue.code !== "custom" || issue.params === undefined)
    return { setting, constraint };
  const updateMode = issue.params.update_mode;
  const pendingRestart = issue.params.pending_restart;
  return {
    setting,
    constraint,
    ...(updateMode === "runtime" || updateMode === "restart"
      ? { update_mode: updateMode }
      : {}),
    ...(typeof pendingRestart === "boolean"
      ? { pending_restart: pendingRestart }
      : {}),
  };
};

export const parseJebMcpTimeoutMs = (
  value: string | undefined,
): Result<number | undefined, ConfigurationError> => {
  if (value === undefined) return ok(undefined);
  const parsed = providerStartupTimeoutSchema.safeParse(value);
  if (parsed.success) return ok(parsed.data);
  return err(
    new ConfigurationError("Invalid magnt environment configuration", {
      cause: parsed.error,
      settings: [
        {
          setting: "MAGNT_JEB_MCP_TIMEOUT_MS",
          constraint:
            parsed.error.issues[0]?.message ?? "must be a valid timeout",
        },
      ],
    }),
  );
};

export type Environment = Omit<
  z.infer<typeof environmentSchema>,
  "HOPPER_LOADER_ARGS_JSON" | "MAGNT_REFERENCE_SECRET_PATTERNS_JSON"
> & {
  readonly loaderArgs: readonly string[];
  readonly referenceSecretPatterns: readonly string[];
};

export const parseEnvironmentValues = (
  environment: Readonly<Record<string, string | undefined>>,
  unresolvedSettings: ReadonlySet<string> = new Set(),
): Result<Environment, ConfigurationError> => {
  const keys = new Set([...Object.keys(environment), ...unresolvedSettings]);
  const invalidEntries = [...keys]
    .filter(
      (key) =>
        key.includes("=") ||
        key.includes("\0") ||
        (Object.hasOwn(environment, key) && environment[key]?.includes("\0")),
    )
    .map((setting) => ({
      setting,
      constraint: setting.includes("=")
        ? "Environment variable names must not contain '='"
        : "Environment variable names and values must not contain NUL bytes",
    }));
  if (invalidEntries.length > 0)
    return err(
      new ConfigurationError("Invalid magnt environment configuration", {
        settings: invalidEntries,
      }),
    );
  const literals = Object.fromEntries(
    Object.entries(environment).filter(([key]) => !unresolvedSettings.has(key)),
  );
  const parsed = environmentSchema.safeParse(literals);
  if (!parsed.success) {
    const settings = parsed.error.issues.map((issue) =>
      configurationSettingFromIssue(issue),
    );
    return err(
      new ConfigurationError("Invalid magnt environment configuration", {
        cause: parsed.error,
        settings,
      }),
    );
  }
  const {
    HOPPER_LOADER_ARGS_JSON: encodedLoaderArgs,
    MAGNT_REFERENCE_SECRET_PATTERNS_JSON: encodedSecretPatterns,
    ...env
  } = parsed.data;
  const loaderArgs = parseLoaderArgs(encodedLoaderArgs);
  if (!loaderArgs.ok) return loaderArgs;
  const secretPatterns = parseStringArray(
    encodedSecretPatterns,
    "MAGNT_REFERENCE_SECRET_PATTERNS_JSON",
  );
  if (!secretPatterns.ok) return secretPatterns;
  return ok({
    ...env,
    loaderArgs: loaderArgs.value,
    referenceSecretPatterns: secretPatterns.value,
  });
};

export const parseEnvironment = (
  environment: Readonly<Record<string, string | undefined>>,
  unresolvedSettings: ReadonlySet<string> = new Set(),
): Result<Environment, ConfigurationError> => {
  const parsed = parseEnvironmentValues(environment, unresolvedSettings);
  if (!parsed.ok) return parsed;
  const env = parsed.value;
  if (env.MAGNT_GHIDRA_CHECKPOINT_DIR !== undefined) {
    const conflicts = [
      "MAGNT_GHIDRA_PROJECT_PATH",
      "MAGNT_GHIDRA_SEED_FILE",
      "MAGNT_GHIDRA_NATIVEAOT_JAR",
      "MAGNT_GHIDRA_LANGUAGE_ID",
      "MAGNT_GHIDRA_DISABLED_ANALYZERS",
      "MAGNT_GHIDRA_ANALYZER_OPTIONS",
    ].filter((key) => Reflect.get(env, key) !== undefined);
    if (conflicts.length > 0)
      return err(
        new ConfigurationError(
          "Ghidra checkpoints currently support stock fresh-import analysis only",
          {
            settings: conflicts.map((setting) => ({
              setting,
              constraint: "cannot be combined with MAGNT_GHIDRA_CHECKPOINT_DIR",
            })),
          },
        ),
      );
  }
  const project = env.MAGNT_GHIDRA_PROJECT_PATH;
  const incompatible =
    project === undefined
      ? env.MAGNT_GHIDRA_PROGRAM_NAME === undefined ||
        unresolvedSettings.has("MAGNT_GHIDRA_PROJECT_PATH")
        ? []
        : ["MAGNT_GHIDRA_PROGRAM_NAME"]
      : (
          [
            "MAGNT_GHIDRA_LANGUAGE_ID",
            "MAGNT_GHIDRA_COMPILER_SPEC_ID",
            "MAGNT_GHIDRA_SEED_FILE",
            "MAGNT_GHIDRA_DISABLED_ANALYZERS",
            "MAGNT_GHIDRA_ANALYZER_OPTIONS",
            "MAGNT_GHIDRA_NATIVEAOT_JAR",
          ] as const
        ).filter((setting) => env[setting] !== undefined);
  if (incompatible.length > 0)
    return err(
      new ConfigurationError("Invalid existing Ghidra project configuration", {
        settings: incompatible.map((setting) => ({
          setting,
          constraint:
            project === undefined
              ? "requires MAGNT_GHIDRA_PROJECT_PATH"
              : "Import and analysis overrides cannot be combined with an existing project",
        })),
      }),
    );
  if (
    env.MAGNT_GHIDRA_COMPILER_SPEC_ID !== undefined &&
    env.MAGNT_GHIDRA_LANGUAGE_ID === undefined &&
    !unresolvedSettings.has("MAGNT_GHIDRA_LANGUAGE_ID")
  )
    return err(
      new ConfigurationError("Invalid magnt environment configuration", {
        settings: [
          {
            setting: "MAGNT_GHIDRA_COMPILER_SPEC_ID",
            constraint: "requires MAGNT_GHIDRA_LANGUAGE_ID",
          },
        ],
      }),
    );
  return parsed;
};

type ProviderEnvironmentId = "ghidra" | "ida" | "binary-ninja";

const providerOwningSetting = (
  setting: string,
): ProviderEnvironmentId | undefined => {
  if (Object.hasOwn(ghidraEnvironmentShape, setting)) return "ghidra";
  if (Object.hasOwn(binaryNinjaEnvironmentShape, setting))
    return "binary-ninja";
  return Object.hasOwn(idaEnvironmentShape, setting) ? "ida" : undefined;
};

export const parseRuntimeEnvironment = (
  environment: Readonly<Record<string, string | undefined>>,
): Result<
  {
    readonly environment: Environment;
    readonly providerFailures: Readonly<
      Partial<Record<ProviderEnvironmentId, ConfigurationError>>
    >;
  },
  ConfigurationError
> => {
  const providerFailures: Partial<
    Record<ProviderEnvironmentId, ConfigurationError>
  > = {};
  let admitted = environment;
  for (;;) {
    const parsed = parseEnvironment(admitted);
    if (parsed.ok) return ok({ environment: parsed.value, providerFailures });
    const { error } = parsed;
    const refused = new Set(
      error.settings.map(({ setting }) => providerOwningSetting(setting)),
    );
    if (refused.size === 0 || refused.has(undefined)) return parsed;
    for (const id of refused)
      if (id !== undefined)
        providerFailures[id] = new ConfigurationError(error.message, {
          cause: error,
          settings: error.settings.filter(
            ({ setting }) => providerOwningSetting(setting) === id,
          ),
        });
    admitted = Object.fromEntries(
      Object.entries(admitted).filter(
        ([setting]) => !refused.has(providerOwningSetting(setting)),
      ),
    );
  }
};
