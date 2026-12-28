import { join } from "node:path";

/**
 * Use the checkpoint fixture's private paths and default Ghidra analysis inputs.
 * @param {Readonly<NodeJS.ProcessEnv>} environment
 * @param {string} root
 */
export function ghidraCheckpointEnvironment(environment, root) {
  /** @type {NodeJS.ProcessEnv} */
  const env = {
    ...environment,
    HOME: root,
    XDG_CONFIG_HOME: join(root, "config"),
    XDG_CACHE_HOME: join(root, "cache"),
    XDG_DATA_HOME: join(root, "data"),
    TMPDIR: join(root, "runtime"),
    JDK_JAVA_OPTIONS: `-Duser.home=${root}`,
    MAGNT_ANALYSIS_PROVIDER: "ghidra",
    MAGNT_GHIDRA_CHECKPOINT_DIR: join(root, "checkpoints"),
  };
  for (const name of [
    "MAGNT_GHIDRA_PROJECT_PATH",
    "MAGNT_GHIDRA_PROGRAM_NAME",
    "MAGNT_GHIDRA_SEED_FILE",
    "MAGNT_GHIDRA_NATIVEAOT_JAR",
    "MAGNT_GHIDRA_LANGUAGE_ID",
    "MAGNT_GHIDRA_COMPILER_SPEC_ID",
    "MAGNT_GHIDRA_DISABLED_ANALYZERS",
    "MAGNT_GHIDRA_ANALYZER_OPTIONS",
  ])
    delete env[name];
  return env;
}
