import { expectResultValue } from "../../support/expectResultValue.js";
import {
  access,
  mkdir,
  readdir,
  readFile,
  rm,
  writeFile,
} from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { beforeAll, beforeEach, expect } from "vitest";
import { Scalar, stringify } from "yaml";
import { z } from "zod";

import {
  effectiveClientServer,
  parseClientConfiguration,
  clientRegistrationEntry,
} from "../../../src/application/ClientConfigurationDocument.js";
import { cliTest } from "../../support/cli/cliFixture.js";
import {
  createTestWorkspace,
  removeTestWorkspace,
} from "../../support/workspace/workspaceFixture.js";

let home = "";

beforeAll(async () => {
  home = (await createTestWorkspace("rea-registration-runtime-")).root;
});

const clearExcept = async (
  directory: string,
  kept: readonly string[],
): Promise<void> => {
  const [head, ...rest] = kept;
  await Promise.all(
    (await readdir(directory)).map((entry) =>
      entry !== head
        ? rm(join(directory, entry), { recursive: true, force: true })
        : rest.length > 0
          ? clearExcept(join(directory, entry), rest)
          : undefined,
    ),
  );
};

beforeEach(async () => {
  await clearExcept(home, [".magnt", "cache", "native"]);
});

cliTest.afterAll(async ({ cliCommandSession }) => {
  await cliCommandSession.close();
  if (home !== "") await removeTestWorkspace(home);
});

// Registration configuration tests must not discover installed providers or
// plan provider-environment edits based on the machine running the suite.
const missingHopperAndGhidraEnvironment = (home: string) => ({
  HOPPER_LAUNCHER_PATH: join(home, "missing-hopper"),
  GHIDRA_INSTALL_DIR: join(home, "missing-ghidra"),
  JAVA_HOME: join(home, "missing-java"),
});

const selectedProviderEnvironment = (home: string) => ({
  HOPPER_LAUNCHER_PATH: join(home, "missing-hopper"),
  HOPPER_LOADER_ARGS_JSON: '["", "--loader", "Mach-O"]',
  GHIDRA_INSTALL_DIR: join(home, "offline-ghidra"),
  GHIDRA_HEADLESS_MAXMEM: "512M",
  GHIDRA_MAXMEM: "3G",
  JAVA_HOME: join(home, "offline-jdk"),
  MAGNT_IDA_MCP_CONFIG: join(home, "offline-ida.json"),
  MAGNT_JADX_MCP_JAR: join(home, "offline-jadx.jar"),
  MAGNT_KUNA_COMMAND: join(home, "offline-kuna"),
  MAGNT_ADB_PATH: join(home, "offline-adb"),
  MAGNT_APKTOOL_COMMAND: join(home, "offline-apktool"),
  MAGNT_VINEFLOWER_COMMAND: join(home, "offline vineflower"),
  MAGNT_TSHARK_COMMAND: join(home, "offline-tshark"),
  MAGNT_CAPINFOS_COMMAND: join(home, "offline-capinfos"),
  MAGNT_TSHARK_PRLIMIT_COMMAND: join(home, "offline-prlimit"),
  MAGNT_OBJDUMP_COMMAND: join(home, "offline-objdump"),
  MAGNT_GDB_COMMAND: join(home, "offline-gdb"),
  MAGNT_RIZIN_COMMAND: join(home, "offline-rizin"),
  MAGNT_CUTTER_BRIDGE_DIR: join(home, "cutter-bridge"),
  MAGNT_WABT_BIN_DIRECTORY: join(home, "wabt"),
  MAGNT_WAKARU_COMMAND: join(home, "offline-wakaru"),
  MAGNT_JAVASCRIPT_PRLIMIT_COMMAND: join(home, "javascript-prlimit"),
  MAGNT_BINWALK_COMMAND: join(home, "offline-binwalk"),
  MAGNT_UNBLOB_COMMAND: join(home, "offline-unblob"),
  MAGNT_FIRMWARE_PRLIMIT_COMMAND: join(home, "firmware-prlimit"),
  MAGNT_EVM_PRLIMIT_COMMAND: join(home, "evm-prlimit"),
  MAGNT_SIGROK_COMMAND: join(home, "offline-sigrok"),
  MAGNT_SIGROK_PRLIMIT_COMMAND: join(home, "sigrok-prlimit"),
  MAGNT_MITMDUMP_COMMAND: join(home, "offline-mitmdump"),
  MAGNT_BROWSER_EXECUTABLE: join(home, "offline-chromium"),
  MAGNT_BROWSER_NO_SANDBOX: "false",
  MAGNT_PWNTOOLS_PYTHON: join(home, "offline-python"),
  MAGNT_PWNTOOLS_MAX_INPUT_BYTES: "67108864",
  MAGNT_PRODUCER_OUTPUT_BYTES: "8388608",
  MAGNT_PWNDBG_GDB: join(home, "pwndbg-gdb"),
  MAGNT_PWNDBG_GDBINIT: join(home, "pwndbg-gdbinit"),
  MAGNT_PWNDBG_VENV_PATH: join(home, "pwndbg-venv"),
  ...(process.platform === "darwin"
    ? {}
    : {
        MAGNT_DARWIN_SWIFTC_PATH: join(home, "offline-swiftc"),
        MAGNT_DARWIN_MODULE_CACHE_PATH: join(home, "swift-module-cache"),
        SDKROOT: join(home, "macos-sdk"),
      }),
  MAGNT_SWIFTC_COMPILE_TIMEOUT_MS: "180000",
  MAGNT_LOG_LEVEL: "warn",
  MAGNT_ASAR_MAX_LISTING_BYTES: "134217728",
  MAGNT_GHIDRA_VALUE_FLOW_MAX_OPERATIONS: "6000",
  MAGNT_GHIDRA_VALUE_FLOW_MAX_INPUTS_PER_OPERATION: "128",
  MAGNT_GHIDRA_VALUE_FLOW_MAX_EDGES: "24000",
  MAGNT_GHIDRA_DECOMPILE_MAX_PAYLOAD_MIB: "128",
  MAGNT_REFERENCE_SECRET_PATTERNS_JSON: '["explicit-private-value"]',
  MAGNT_ANALYSIS_PROVIDER: "ghidra",
  MAGNT_MCP_INPUT_SCHEMA_PROFILE: "compact",
  MAGNT_MCP_OUTPUT_SCHEMA_PROFILE: "off",
  MAGNT_MCP_MAX_RESPONSE_BYTES: "20971520",
  MAGNT_MCP_TOOL_FAMILIES: "session",
});

cliTest(
  "retains selected Qwen settings across new, updated and refused registrations",
  async ({ cli }) => {
    const config = join(home, ".qwen/settings.json");
    const selected = selectedProviderEnvironment(home);
    const run = (values: typeof selected, families?: string) =>
      cli.run({
        arguments: [
          "setup",
          "--client",
          "qwen_code",
          "--skill=false",
          "--yes",
          "--json",
          ...(families === undefined ? [] : ["--tool-families", families]),
        ],
        cwd: home,
        environment: {
          HOME: home,
          USERPROFILE: home,
          QWEN_HOME: dirname(config),
          ...values,
          CALLER_UNRELATED_SETTING: "do not copy",
          MAGNT_UNKNOWN_SETTING: "do not copy",
          MAGNT_PROCESS_RUN_ID: "do not copy",
          MAGNT_TOKEN: "do not copy",
          HOPPER_TARGET_PATH: "do not copy",
        },
      });
    const setup = await run(selected);
    expect(setup.exitCode, setup.stdout).toBe(0);
    const configured = await readFile(config, "utf8");
    expect(configured).not.toContain("do not copy");
    expect(
      effectiveClientServer(
        expectResultValue(parseClientConfiguration(configured, "json")),
        "magnt",
      ),
    ).toHaveProperty("env", selected);

    const foreign = { command: "foreign-tool", args: ["keep"] };
    const document = JSON.parse(configured) as {
      mcpServers: Record<string, unknown>;
    };
    document.mcpServers.foreign = foreign;
    const original = JSON.stringify(document);
    await writeFile(config, original);

    const changed = {
      ...selected,
      MAGNT_OBJDUMP_COMMAND: join(home, "replacement-objdump"),
      MAGNT_VINEFLOWER_COMMAND: join(home, "replacement vineflower"),
      HOPPER_LOADER_ARGS_JSON: "[]",
      GHIDRA_HEADLESS_MAXMEM: "",
      GHIDRA_MAXMEM: "768M",
      MAGNT_MCP_OUTPUT_SCHEMA_PROFILE: "compact",
    };
    const scope = "native,application,session";
    const updated = await run(changed, scope);
    expect(updated.exitCode, updated.stdout).toBe(0);
    const saved = await readFile(config, "utf8");
    expect(saved).not.toContain("do not copy");
    const parsed = expectResultValue(parseClientConfiguration(saved, "json"));
    expect(effectiveClientServer(parsed, "foreign")).toEqual(foreign);
    expect(effectiveClientServer(parsed, "magnt")).toHaveProperty("env", {
      ...changed,
      MAGNT_MCP_TOOL_FAMILIES: scope,
    });
    const backup = `${config}.magnt.backup`;
    expect(await readFile(backup, "utf8")).toBe(original);

    const repeated = await run(changed, scope);
    expect(repeated.exitCode, repeated.stdout).toBe(0);
    expect(repeated.json).toMatchObject({
      plannedActions: [],
      appliedActions: [],
    });
    expect(await readFile(config, "utf8")).toBe(saved);

    const rejected = await run(changed, "session,typo");
    expect(rejected.exitCode).not.toBe(0);
    expect(rejected.stdout + rejected.stderr).toContain(
      "MAGNT_MCP_TOOL_FAMILIES",
    );
    expect(await readFile(config, "utf8")).toBe(saved);
    expect(await readFile(backup, "utf8")).toBe(original);
  },
);

cliTest.skipIf(process.platform !== "win32")(
  "rejects lowercase Windows provider settings in doctor and setup without writing",
  async ({ cli }) => {
    const config = join(home, ".cursor/mcp.json");
    await mkdir(dirname(config), { recursive: true });
    const original = JSON.stringify({
      mcpServers: {
        magnt: clientRegistrationEntry(
          "json",
          [process.execPath, resolve("scripts/magnt.mjs"), "mcp"],
          { magnt_analysis_provider: "invalid provider" },
        ),
      },
    });
    await writeFile(config, original);
    const environment = {
      HOME: home,
      USERPROFILE: home,
      XDG_CONFIG_HOME: join(home, ".config"),
      ...missingHopperAndGhidraEnvironment(home),
    };
    const doctor = await cli.run({
      arguments: ["doctor", "--client", "cursor", "--skill=false", "--json"],
      cwd: home,
      environment,
    });
    expect(doctor.exitCode).toBe(1);
    expect(doctor.json).toMatchObject({
      scope_checks: expect.arrayContaining([
        expect.objectContaining({
          name: "registration:cursor",
          ok: false,
          classification: "config_drift",
          remediation: expect.stringContaining("MAGNT_ANALYSIS_PROVIDER"),
        }),
      ]),
    });
    const setup = await cli.run({
      arguments: [
        "setup",
        "--client",
        "cursor",
        "--skill=false",
        "--yes",
        "--json",
      ],
      cwd: home,
      environment,
    });
    expect(setup.exitCode).toBe(1);
    expect(setup.json).toMatchObject({
      status: "needs_human",
      plannedActions: [],
      appliedActions: [],
      remediation: expect.stringContaining("MAGNT_ANALYSIS_PROVIDER"),
    });
    expect(await readFile(config, "utf8")).toBe(original);
    await expect(access(`${config}.magnt.backup`)).rejects.toMatchObject({
      code: "ENOENT",
    });
  },
);

const scenarios = [
  {
    client: "cursor",
    format: "json",
    path: ".cursor/mcp.json",
    setting: "HOPPER_LOADER_ARGS_JSON",
    invalid: { HOPPER_LOADER_ARGS_JSON: "{" },
    startupExitCode: 1,
    repaired: { HOPPER_LOADER_ARGS_JSON: '["", "--loader", "Mach-O"]' },
  },
  {
    client: "dsh",
    format: "dsh",
    path: ".dsh/cordis.patch.yml",
    setting: "MAGNT_GHIDRA_COMPILER_SPEC_ID",
    invalid: { MAGNT_GHIDRA_COMPILER_SPEC_ID: "borlandcpp" },
    startupExitCode: 0,
    repaired: {
      MAGNT_GHIDRA_COMPILER_SPEC_ID: "borlandcpp",
      MAGNT_GHIDRA_LANGUAGE_ID: "x86:LE:32:default",
    },
  },
] as const;

cliTest.for([
  {
    client: "cursor",
    format: "json",
    path: ".cursor/mcp.json",
    position: "value",
  },
  {
    client: "dsh",
    format: "dsh",
    path: ".dsh/cordis.patch.yml",
    position: "expression name",
  },
] as const)(
  "refuses a NUL environment $position in $client before setup writes",
  async (scenario, { cli }) => {
    const config = join(home, scenario.path);
    await mkdir(dirname(config), { recursive: true });
    const environment = {
      HOME: home,
      USERPROFILE: home,
      XDG_CONFIG_HOME: join(home, ".config"),
      DSH_HOME: join(home, ".dsh"),
      ...missingHopperAndGhidraEnvironment(home),
    };
    const valueMarker = "reaNulFixtureValue_6c04e2";
    const registration = (env: Readonly<Record<string, string>>) => {
      const entry = clientRegistrationEntry(
        scenario.format,
        [process.execPath, resolve("scripts/magnt.mjs"), "mcp"],
        env,
      );
      if (scenario.format === "dsh") entry.toolCallTimeoutMs = 3_600_000;
      if (scenario.position === "expression name")
        entry.env = Object.fromEntries(
          Object.entries(env).map(([key, value]) => {
            if (!key.includes("\0")) return [key, value];
            const expression = new Scalar(`process.env.${valueMarker}`);
            expression.tag = "tag:yaml.org,2002:js";
            return [key, expression];
          }),
        );
      return scenario.format === "dsh"
        ? stringify([
            {
              insert: [
                {
                  id: "magnt-mcp",
                  name: "@deepseek-ai/dsh-mcp-client",
                  config: entry,
                },
              ],
            },
          ])
        : JSON.stringify({ mcpServers: { magnt: entry } });
    };
    const original = registration(
      scenario.position === "value"
        ? { CALLER_SETTING: `${valueMarker}\0value` }
        : { ["CALLER\0SETTING"]: `${valueMarker} value` },
    );
    expect(original).toContain(valueMarker);
    await writeFile(config, original);
    const doctor = await cli.run({
      arguments: [
        "doctor",
        "--client",
        scenario.client,
        "--skill=false",
        "--json",
      ],
      cwd: home,
      environment,
    });
    expect(doctor.exitCode).toBe(1);
    expect(doctor.json).toMatchObject({
      scope_checks: expect.arrayContaining([
        expect.objectContaining({
          name: `registration:${scenario.client}`,
          ok: false,
          classification: "config_drift",
          remediation: expect.stringContaining("NUL"),
        }),
      ]),
    });
    const setup = await cli.run({
      arguments: [
        "setup",
        "--client",
        scenario.client,
        "--skill=false",
        "--yes",
        "--json",
      ],
      cwd: home,
      environment,
    });
    expect(setup.exitCode).toBe(1);
    expect(setup.json).toMatchObject({
      status: "needs_human",
      plannedActions: [],
      appliedActions: [],
      remediation: expect.stringContaining("NUL"),
    });
    expect(
      setup.stdout + setup.stderr + doctor.stdout + doctor.stderr,
    ).not.toContain(valueMarker);
    expect(await readFile(config, "utf8")).toBe(original);
    await expect(access(`${config}.magnt.backup`)).rejects.toMatchObject({
      code: "ENOENT",
    });

    if (scenario.position !== "value") return;
    const repaired = registration({
      CALLER_SETTING: "ordinary\nvalue=二\t",
      EMPTY_SETTING: "",
    });
    await writeFile(config, repaired);
    const healthy = await cli.run({
      arguments: [
        "doctor",
        "--client",
        scenario.client,
        "--skill=false",
        "--json",
      ],
      cwd: home,
      environment,
    });
    expect(healthy.exitCode, healthy.stdout).toBe(0);
    expect(healthy.json).toMatchObject({ healthy: true });
    expect(await readFile(config, "utf8")).toBe(repaired);
  },
);

for (const scenario of scenarios)
  cliTest(
    `setup and doctor reject ${scenario.client} overrides reported by MCP startup`,
    async ({ cli }) => {
      const config = join(home, scenario.path);
      await mkdir(dirname(config), { recursive: true });
      const environment = {
        HOME: home,
        USERPROFILE: home,
        XDG_CONFIG_HOME: join(home, ".config"),
        DSH_HOME: join(home, ".dsh"),
        ...missingHopperAndGhidraEnvironment(home),
      };
      const registration = (env: Readonly<Record<string, string>>) => {
        const server = {
          command: "npx",
          args: ["-y", "magnt@6.6.0", "mcp"],
          env: {
            CALLER_SETTING: "keep exactly",
            ["__proto__"]: "retain caller key",
            ...env,
          },
        };
        return scenario.client === "dsh"
          ? stringify([
              {
                insert: [
                  {
                    id: "magnt-mcp",
                    name: "@deepseek-ai/dsh-mcp-client",
                    config: {
                      serverName: "magnt",
                      transport: "stdio",
                      ...server,
                    },
                  },
                ],
              },
            ])
          : JSON.stringify({ mcpServers: { magnt: server } });
      };
      const original = registration(scenario.invalid);
      await writeFile(config, original);
      const startup = await cli.run({
        arguments: ["mcp"],
        cwd: home,
        environment: { ...environment, ...scenario.invalid },
      });
      expect(startup.exitCode).toBe(scenario.startupExitCode);
      expect(startup.stderr).toContain(scenario.setting);
      expect(startup.stdout).toBe("");
      const run = (args: readonly string[]) =>
        cli.run({ arguments: [...args, "--json"], cwd: home, environment });
      const setup = await run([
        "setup",
        "--client",
        scenario.client,
        "--skill=false",
        "--yes",
      ]);
      expect(setup.exitCode).toBe(1);
      expect(setup.json).toMatchObject({
        status: "needs_human",
        plannedActions: [],
        appliedActions: [],
        remediation: expect.stringContaining(scenario.setting),
      });
      const doctor = await run(["doctor", "--client", scenario.client]);
      expect(doctor.exitCode).toBe(1);
      expect(doctor.json).toMatchObject({
        identity: {
          registrations: expect.arrayContaining([
            expect.objectContaining({
              client: scenario.client,
              state: "invalid",
              remediation: expect.stringContaining(scenario.setting),
            }),
          ]),
        },
      });
      expect(await readFile(config, "utf8")).toBe(original);
      await expect(access(`${config}.magnt.backup`)).rejects.toMatchObject({
        code: "ENOENT",
      });

      const repaired = registration(scenario.repaired);
      await writeFile(config, repaired);
      const configured = await run([
        "setup",
        "--client",
        scenario.client,
        "--skill=false",
        "--yes",
      ]);
      expect(configured.exitCode, configured.stdout).toBe(0);
      const text = await readFile(config, "utf8");
      const parsed = expectResultValue(
        parseClientConfiguration(text, scenario.format),
      );
      expect(effectiveClientServer(parsed, "magnt")).toMatchObject({
        env: {
          CALLER_SETTING: "keep exactly",
          ["__proto__"]: "retain caller key",
          ...scenario.repaired,
        },
      });
      expect(await readFile(`${config}.magnt.backup`, "utf8")).toBe(repaired);
      const repeated = await run([
        "setup",
        "--client",
        scenario.client,
        "--skill=false",
        "--yes",
      ]);
      expect(repeated.json).toMatchObject({
        status: "ready",
        appliedActions: [],
        plannedActions: [],
      });
      expect(await readFile(config, "utf8")).toBe(text);
    },
  );

cliTest(
  "OpenCode CLI validates dependent settings after merging JSON and JSONC",
  async ({ cli }) => {
    const terminalRoot = join(home, "terminal-config");
    const clientRoot = join(home, "client-config");
    const directory = join(terminalRoot, "opencode");
    await mkdir(directory, { recursive: true });
    const lower = join(directory, "opencode.json");
    const upper = join(directory, "opencode.jsonc");
    const content = (env: Record<string, string>) =>
      JSON.stringify({
        mcp: {
          magnt: clientRegistrationEntry(
            "opencode",
            [process.execPath, resolve("scripts/magnt.mjs"), "mcp"],
            env,
          ),
        },
      });
    const lowerContent = content({
      MAGNT_GHIDRA_LANGUAGE_ID: "x86:LE:32:default",
      XDG_CONFIG_HOME: clientRoot,
    });
    const upperContent = content({
      ...missingHopperAndGhidraEnvironment(home),
      MAGNT_GHIDRA_COMPILER_SPEC_ID: "borlandcpp",
    });
    await writeFile(lower, lowerContent);
    await writeFile(upper, upperContent);
    const saved = join(terminalRoot, "magnt", "magnt.json");
    await mkdir(dirname(saved), { recursive: true });
    await writeFile(
      saved,
      JSON.stringify({ MAGNT_IDA_MCP_CONFIG: join(home, "unused-ida.json") }),
    );
    const environment = {
      HOME: home,
      USERPROFILE: home,
      XDG_CONFIG_HOME: terminalRoot,
      ...missingHopperAndGhidraEnvironment(home),
    };
    const run = (args: readonly string[]) =>
      cli.run({
        arguments: [...args, "--json"],
        cwd: home,
        environment,
        freshProcess: true,
      });
    const setup = await run([
      "setup",
      "--client",
      "opencode",
      "--skill=false",
      "--yes",
    ]);
    expect(setup.exitCode, setup.stdout).toBe(0);
    expect(setup.json).toMatchObject({
      status: "ready",
      plannedActions: [],
      appliedActions: [],
    });
    const doctor = await run(["doctor", "--client", "opencode"]);
    expect(doctor.exitCode, doctor.stdout).toBe(0);
    expect(doctor.json).toMatchObject({
      identity: {
        registrations: expect.arrayContaining([
          expect.objectContaining({ client: "opencode", state: "aligned" }),
        ]),
      },
    });
    expect(await readFile(lower, "utf8")).toBe(lowerContent);
    expect(await readFile(upper, "utf8")).toBe(upperContent);
    const withoutLanguage = content({ CALLER_SETTING: "retained" });
    await writeFile(lower, withoutLanguage);
    const missing = await run([
      "setup",
      "--client",
      "opencode",
      "--skill=false",
      "--yes",
    ]);
    expect(missing.exitCode).toBe(1);
    expect(missing.json).toMatchObject({
      status: "needs_human",
      plannedActions: [],
      appliedActions: [],
      remediation: expect.stringContaining("MAGNT_GHIDRA_COMPILER_SPEC_ID"),
    });
    const invalidDoctor = await run(["doctor", "--client", "opencode"]);
    expect(invalidDoctor.exitCode).toBe(1);
    expect(invalidDoctor.json).toMatchObject({
      identity: {
        registrations: expect.arrayContaining([
          expect.objectContaining({ client: "opencode", state: "invalid" }),
        ]),
      },
    });
    expect(await readFile(lower, "utf8")).toBe(withoutLanguage);
    expect(await readFile(upper, "utf8")).toBe(upperContent);
    for (const path of [lower, upper])
      await expect(access(`${path}.magnt.backup`)).rejects.toMatchObject({
        code: "ENOENT",
      });
  },
);

cliTest(
  "public setup propagates selected provider deadlines and input profile to Codex and Kimi",
  async ({ cli }) => {
    const codexHome = join(home, "codex");
    const kimiHome = join(home, "kimi");
    await Promise.all(
      [codexHome, kimiHome].map((path) => mkdir(path, { recursive: true })),
    );
    const selected = {
      ...missingHopperAndGhidraEnvironment(home),
      MAGNT_ANALYSIS_PROVIDER: "auto",
      MAGNT_BRIDGE_MAX_REQUEST_BYTES: "33554432",
      MAGNT_GHIDRA_STARTUP_TIMEOUT_MS: "2700001",
      MAGNT_HOPPER_STARTUP_TIMEOUT_MS: "2800002",
      MAGNT_JEB_MCP_TIMEOUT_MS: "2900003",
      MAGNT_MCP_INPUT_SCHEMA_PROFILE: "compact",
      MAGNT_CAPTURE_DECODER_OLD_GENERATION_MIB: "256",
      MAGNT_REGEX_MATCHING_DEADLINE_MS: "10000",
      MAGNT_REGEX_WORKER_HEAP_REQUEST_MIB: "256",
      MAGNT_MCP_INITIALIZE_BUDGET_MS: "16000",
      MAGNT_MCP_TOOLS_LIST_BUDGET_MS: "6000",
      MAGNT_MCP_FIRST_CATALOG_BUDGET_MS: "21000",
      MAGNT_MCP_DOCTOR_DEADLINE_MS: "31000",
    };
    const environment = {
      HOME: home,
      USERPROFILE: home,
      XDG_CONFIG_HOME: join(home, ".config"),
      CODEX_HOME: codexHome,
      KIMI_CODE_HOME: kimiHome,
      ...selected,
      MAGNT_UNRELATED_MARKER: "do-not-persist",
    };
    const run = (arguments_: readonly string[]) =>
      cli.run({
        arguments: [...arguments_, "--json"],
        cwd: home,
        environment,
      });

    for (const [client, config, format, timeout] of [
      [
        "codex",
        join(codexHome, "config.toml"),
        "toml",
        { tool_timeout_sec: 3021n },
      ],
      [
        "kimi",
        join(kimiHome, "mcp.json"),
        "kimi",
        { toolTimeoutMs: 3_020_003 },
      ],
    ] as const) {
      const setup = await run([
        "setup",
        "--client",
        client,
        "--skill=false",
        "--yes",
      ]);
      expect(setup.exitCode, setup.stderr).toBe(0);
      expect(setup.json).toMatchObject({ status: "ready" });
      const text = await readFile(config, "utf8");
      expect(text).not.toContain("MAGNT_UNRELATED_MARKER");
      const registration = effectiveClientServer(
        expectResultValue(parseClientConfiguration(text, format)),
        "magnt",
      );
      expect(registration).toMatchObject(timeout);
      expect(registration).toHaveProperty("env", selected);
    }

    const doctor = await run(["doctor", "--client", "kimi"]);
    expect(doctor.exitCode, doctor.stderr).toBe(0);
    expect(doctor.json).toMatchObject({
      identity: {
        registrations: expect.arrayContaining([
          expect.objectContaining({ client: "kimi", state: "aligned" }),
        ]),
      },
    });
  },
);

cliTest(
  "Harness resolves only the home settings needed for its IDA budget",
  async ({ cli }) => {
    const cordis = join(home, ".dsh", "cordis.patch.yml");
    await mkdir(dirname(cordis), { recursive: true });
    const idaConfig = join(home, "ida.json");
    await writeFile(
      idaConfig,
      JSON.stringify({
        url: "http://127.0.0.1:12345/mcp",
        protocol: "native",
        timeoutMs: 900_000,
      }),
    );
    const homeSetting = process.platform === "win32" ? "USERPROFILE" : "HOME";
    const expression = `${homeSetting}: !!js process.env.${homeSetting}`;
    const registration = (lookup: string = "") => `- insert:
    - id: magnt-mcp
      name: "@deepseek-ai/dsh-mcp-client"
      config:
        serverName: magnt
        transport: stdio
        command: magnt
        args: [mcp]
        env:
          MAGNT_ANALYSIS_PROVIDER: ida
          ${expression}
${lookup}`;
    const run = (arguments_: string[], terminalConfigHome?: string) =>
      cli.run({
        arguments: [
          ...arguments_,
          "--client",
          "dsh",
          "--skill=false",
          "--json",
        ],
        cwd: home,
        environment: {
          HOME: home,
          USERPROFILE: home,
          XDG_CONFIG_HOME: terminalConfigHome,
          DSH_HOME: dirname(cordis),
          ...missingHopperAndGhidraEnvironment(home),
        },
        freshProcess: true,
      });
    const configRoot = join(home, "rea-settings");
    const config = join(configRoot, "magnt", "magnt.json");
    await mkdir(dirname(config), { recursive: true });
    await writeFile(
      config,
      JSON.stringify({ MAGNT_IDA_MCP_CONFIG: idaConfig }),
    );
    for (const setting of [
      `MAGNT_IDA_MCP_CONFIG: ${JSON.stringify(idaConfig)}`,
      `XDG_CONFIG_HOME: ${JSON.stringify(configRoot)}`,
    ]) {
      await writeFile(cordis, registration(`          ${setting}\n`));
      const setup = await run(["setup", "--yes"]);
      expect(setup.exitCode, setup.stdout).toBe(0);
      const configured = await readFile(cordis, "utf8");
      expect(configured).toContain(expression);
      expect(configured).toContain("toolCallTimeoutMs: 1020000");
      const doctor = await run(["doctor"]);
      expect(doctor.exitCode, doctor.stdout).toBe(0);
      expect(doctor.json).toMatchObject({
        identity: { registrations: [{ client: "dsh", state: "aligned" }] },
      });
    }

    const recoveryFiles = async () =>
      Promise.all(
        (await readdir(dirname(cordis)))
          .filter((name) => name.startsWith("cordis.patch.yml.magnt"))
          .sort()
          .map(async (name) => [
            name,
            await readFile(join(dirname(cordis), name), "utf8"),
          ]),
      );
    const backups = await recoveryFiles();

    const unresolvedLocator = registration(
      "          XDG_CONFIG_HOME: !!js process.env.XDG_CONFIG_HOME\n",
    );
    await writeFile(cordis, unresolvedLocator);
    const unresolvedSetup = await run(["setup", "--yes"], configRoot);
    expect(unresolvedSetup.exitCode).toBe(1);
    expect(unresolvedSetup.json).toMatchObject({
      remediation: expect.stringContaining("XDG_CONFIG_HOME"),
    });
    expect(await readFile(cordis, "utf8")).toBe(unresolvedLocator);
    expect(await recoveryFiles()).toEqual(backups);

    const unknown = registration();
    await writeFile(cordis, unknown);
    const blocked = await run(["doctor"]);
    expect(blocked.exitCode).toBe(1);
    expect(blocked.json).toMatchObject({
      identity: {
        registrations: [
          {
            client: "dsh",
            state: "invalid",
            remediation: expect.stringContaining("expression-backed settings"),
          },
        ],
      },
    });
    const refused = await run(["setup", "--yes"]);
    expect(refused.exitCode).toBe(1);
    expect(refused.json).toMatchObject({
      remediation: expect.stringContaining(homeSetting),
    });
    expect(await readFile(cordis, "utf8")).toBe(unknown);
    expect(await recoveryFiles()).toEqual(backups);
  },
);

cliTest(
  "setup preserves the client-selected saved configuration when the terminal selects a different one",
  async ({ cli }) => {
    const terminalRoot = join(home, "terminal-config");
    const clientRoot = join(home, "client-config");
    const codex = join(home, ".codex", "config.toml");
    for (const [root, timeoutMs] of [
      [terminalRoot, 900_000],
      [clientRoot, 1_800_000],
    ] as const) {
      const config = join(root, "magnt", "magnt.json");
      const ida = join(root, "ida.json");
      await mkdir(dirname(config), { recursive: true });
      await writeFile(
        ida,
        JSON.stringify({
          url: "http://127.0.0.1:12345/mcp",
          protocol: "native",
          timeoutMs,
        }),
      );
      await writeFile(config, JSON.stringify({ MAGNT_IDA_MCP_CONFIG: ida }));
    }
    await mkdir(dirname(codex), { recursive: true });
    await writeFile(
      codex,
      `[mcp_servers.magnt]
command = "npx"
args = ["-y", "magnt@1.0.0", "mcp"]

[mcp_servers.magnt.env]
MAGNT_ANALYSIS_PROVIDER = "ida"
XDG_CONFIG_HOME = ${JSON.stringify(clientRoot)}
`,
    );
    const run = (command: string[]) =>
      cli.run({
        arguments: [...command, "--client", "codex", "--skill=false", "--json"],
        cwd: home,
        environment: {
          HOME: home,
          USERPROFILE: home,
          CODEX_HOME: dirname(codex),
          XDG_CONFIG_HOME: terminalRoot,
          ...missingHopperAndGhidraEnvironment(home),
        },
        freshProcess: true,
      });
    const setup = await run(["setup", "--yes"]);
    expect(setup.exitCode, setup.stdout).toBe(0);
    expect(setup.json).toMatchObject({
      plannedActions: [
        expect.objectContaining({
          id: "configure_client:codex",
          detail: expect.stringContaining(
            "If the registration has no XDG_CONFIG_HOME",
          ),
        }),
      ],
    });
    const registration = effectiveClientServer(
      expectResultValue(
        parseClientConfiguration(await readFile(codex, "utf8"), "toml"),
      ),
      "magnt",
    );
    expect(registration).toMatchObject({
      tool_timeout_sec: 1920n,
      env: { XDG_CONFIG_HOME: clientRoot },
    });
    expect((await run(["doctor"])).json).toMatchObject({
      identity: { registrations: [{ client: "codex", state: "aligned" }] },
    });
  },
);

cliTest(
  "setup budgets for saved IDA settings and gives the registered server its config locator",
  async ({ cli, processes }) => {
    const configHome = join(home, "selected-config");
    const codexHome = join(home, ".codex");
    const idaConfig = join(home, "ida.json");
    const savedConfig = join(configHome, "magnt", "magnt.json");
    await mkdir(dirname(savedConfig), { recursive: true });
    await mkdir(codexHome, { recursive: true });
    const writeIdaRegistration = (file: string, timeoutMs: number) =>
      writeFile(
        file,
        JSON.stringify({
          url: "http://127.0.0.1:12345/mcp",
          protocol: "native",
          timeoutMs,
        }),
      );
    const saveIdaSetting = async (file: string, timeoutMs: number) => {
      await writeIdaRegistration(file, timeoutMs);
      await writeFile(
        savedConfig,
        JSON.stringify({ MAGNT_IDA_MCP_CONFIG: file }),
      );
    };
    await saveIdaSetting(idaConfig, 900_000);
    const run = (
      arguments_: string[],
      configRoot: string | undefined,
      idaOverride?: string,
    ) =>
      cli.run({
        arguments: [
          ...arguments_,
          "--client",
          "codex",
          "--skill=false",
          "--json",
        ],
        cwd: home,
        environment: {
          HOME: home,
          USERPROFILE: home,
          CODEX_HOME: codexHome,
          XDG_CONFIG_HOME: configRoot,
          ...missingHopperAndGhidraEnvironment(home),
          MAGNT_IDA_MCP_CONFIG: idaOverride,
        },
        freshProcess: true,
      });
    const setup = await run(["setup", "--yes"], configHome);
    expect(setup.exitCode, setup.stdout).toBe(0);
    const registration = effectiveClientServer(
      expectResultValue(
        parseClientConfiguration(
          await readFile(join(codexHome, "config.toml"), "utf8"),
          "toml",
        ),
      ),
      "magnt",
    );
    expect.soft(registration).toMatchObject({
      tool_timeout_sec: 1020n,
      env: { XDG_CONFIG_HOME: configHome },
    });
    const launcher = z
      .object({
        command: z.string(),
        args: z.array(z.string()),
        env: z.record(z.string(), z.string()),
      })
      .parse(registration);
    expect(launcher.env).not.toHaveProperty("MAGNT_IDA_MCP_CONFIG");

    const replacement = join(home, "replacement-ida.json");
    await saveIdaSetting(replacement, 1_200_000);
    const doctor = await run(["doctor"], undefined);
    expect(doctor.exitCode, doctor.stdout).toBe(1);
    expect(doctor.json).toMatchObject({
      identity: {
        registrations: [
          expect.objectContaining({
            client: "codex",
            state: "stale",
            advisory: expect.stringContaining(
              "Setup writes tool_timeout_sec = 1320;",
            ),
          }),
        ],
      },
    });

    const inherited = join(home, "inherited-ida.json");
    await writeIdaRegistration(inherited, 1_800_000);
    const inheritedStatus = {
      identity: {
        registrations: [
          expect.objectContaining({
            client: "codex",
            state: "stale",
            advisory: expect.stringContaining(
              "Setup writes tool_timeout_sec = 1920;",
            ),
          }),
        ],
      },
    };
    expect
      .soft((await run(["doctor"], undefined, inherited)).json)
      .toMatchObject(inheritedStatus);
    await writeFile(replacement, "{");
    expect
      .soft((await run(["doctor"], undefined, inherited)).json)
      .toMatchObject(inheritedStatus);

    await writeFile(savedConfig, "{");
    const start = await processes.run(launcher.command, launcher.args, {
      cwd: home,
      env: {
        HOME: home,
        USERPROFILE: home,
        PATH: process.env.PATH,
        ...launcher.env,
      },
    });
    expect(start.exitCode).toBe(1);
    expect(start.stderr).toContain(savedConfig);
  },
);

cliTest(
  "Codex setup replaces the stored Binary Ninja registration with an explicit path",
  async ({ cli }) => {
    const codexHome = join(home, "codex");
    await mkdir(codexHome, { recursive: true });
    const previous = join(home, "previous-binary-ninja.json");
    const replacement = join(home, "replacement-binary-ninja.json");
    await Promise.all([
      writeFile(
        previous,
        JSON.stringify({
          url: "http://127.0.0.1:12345/mcp",
          timeoutMs: 1_800_001,
        }),
      ),
      writeFile(
        replacement,
        JSON.stringify({
          url: "http://127.0.0.1:12346/mcp",
          timeoutMs: 2_400_001,
        }),
      ),
    ]);
    const environment = {
      HOME: home,
      USERPROFILE: home,
      CODEX_HOME: codexHome,
      ...missingHopperAndGhidraEnvironment(home),
    };
    const setup = (registration: string) =>
      cli.run({
        arguments: [
          "setup",
          "--client",
          "codex",
          "--skill=false",
          "--yes",
          "--json",
        ],
        cwd: home,
        environment: {
          ...environment,
          MAGNT_ANALYSIS_PROVIDER: "binary-ninja",
          MAGNT_BINARY_NINJA_MCP_CONFIG: registration,
        },
      });
    const readRegistration = async () =>
      effectiveClientServer(
        expectResultValue(
          parseClientConfiguration(
            await readFile(join(codexHome, "config.toml"), "utf8"),
            "toml",
          ),
        ),
        "magnt",
      );
    const original = await setup(previous);
    expect(original.exitCode, original.stdout).toBe(0);
    expect(await readRegistration()).toMatchObject({
      tool_timeout_sec: 1921n,
      env: { MAGNT_BINARY_NINJA_MCP_CONFIG: previous },
    });

    const updated = await setup(replacement);
    expect(updated.exitCode, updated.stdout).toBe(0);
    expect(await readRegistration()).toMatchObject({
      tool_timeout_sec: 2521n,
      env: { MAGNT_BINARY_NINJA_MCP_CONFIG: replacement },
    });
    const doctor = await cli.run({
      arguments: ["doctor", "--client", "codex", "--json"],
      cwd: home,
      environment,
    });
    expect(doctor.exitCode, doctor.stdout).toBe(0);
    expect(doctor.json).toMatchObject({
      identity: {
        registrations: expect.arrayContaining([
          expect.objectContaining({
            client: "codex",
            state: "aligned",
          }),
        ]),
      },
    });
  },
);

for (const [client, provider, engine] of [
  ["codex", "ida", "ida"],
  ["kimi", "ida", "ida"],
  ["kimi", "auto", "ida"],
  ["codex", "binary-ninja", "binary-ninja"],
  ["kimi", "binary-ninja", "binary-ninja"],
  ["codex", "auto", "binary-ninja"],
  ["kimi", "auto", "binary-ninja"],
] as const)
  cliTest(
    `public ${client} setup and doctor use the effective ${engine} registration request budget with ${provider} selection`,
    async ({ cli }) => {
      const clientHome = join(home, client);
      await mkdir(clientHome, { recursive: true });
      const registrationConfig = join(home, `${engine}.json`);
      const setting =
        engine === "ida"
          ? "MAGNT_IDA_MCP_CONFIG"
          : "MAGNT_BINARY_NINJA_MCP_CONFIG";
      const writeRegistration = (timeoutMs: number) =>
        writeFile(
          registrationConfig,
          JSON.stringify({
            url: "http://127.0.0.1:12345/mcp",
            ...(engine === "ida" ? { protocol: "native" } : {}),
            headers: { Authorization: "Bearer fixture-credential" },
            timeoutMs,
          }),
        );
      await writeRegistration(1_800_001);
      const environment = {
        HOME: home,
        USERPROFILE: home,
        XDG_CONFIG_HOME: join(home, ".config"),
        CODEX_HOME: clientHome,
        KIMI_CODE_HOME: clientHome,
        ...missingHopperAndGhidraEnvironment(home),
      };
      const setupArguments = [
        "setup",
        "--client",
        client,
        "--skill=false",
        "--yes",
        "--json",
      ];
      const configured = await cli.run({
        arguments: setupArguments,
        cwd: home,
        environment: {
          ...environment,
          MAGNT_ANALYSIS_PROVIDER: provider,
          [setting]: registrationConfig,
        },
      });
      expect(configured.exitCode, configured.stdout).toBe(0);
      const config = join(
        clientHome,
        client === "codex" ? "config.toml" : "mcp.json",
      );
      const text = await readFile(config, "utf8");
      expect(
        effectiveClientServer(
          expectResultValue(
            parseClientConfiguration(
              text,
              client === "codex" ? "toml" : "kimi",
            ),
          ),
          "magnt",
        ),
      ).toMatchObject({
        ...(client === "codex"
          ? { tool_timeout_sec: 1921n }
          : { toolTimeoutMs: 1_920_001 }),
        env: {
          MAGNT_ANALYSIS_PROVIDER: provider,
          [setting]: registrationConfig,
        },
      });
      expect(text).not.toContain("fixture-credential");
      const run = (arguments_: readonly string[]) =>
        cli.run({ arguments: arguments_, cwd: home, environment });
      const healthy = await run(["doctor", "--client", client, "--json"]);
      expect(healthy.exitCode, healthy.stdout).toBe(0);
      expect(JSON.stringify(healthy.json)).not.toContain('"advisory"');

      await writeRegistration(2_400_001);
      const doctor = await run(["doctor", "--client", client, "--json"]);
      expect(doctor.exitCode, doctor.stdout).toBe(1);
      expect(doctor.json).toMatchObject({
        identity: {
          registrations: expect.arrayContaining([
            expect.objectContaining({
              client,
              state: "stale",
              advisory: expect.stringContaining(
                client === "codex"
                  ? "Setup writes tool_timeout_sec = 2521;"
                  : "Setup writes toolTimeoutMs = 2520001;",
              ),
            }),
          ]),
        },
      });
      const repeated = await run(setupArguments);
      expect(repeated.exitCode, repeated.stdout).toBe(0);
      expect(repeated.json).toMatchObject({
        status: "ready",
        appliedActions: [`configured_${client}`],
      });
      const raised = await readFile(config, "utf8");
      expect(
        effectiveClientServer(
          expectResultValue(
            parseClientConfiguration(
              raised,
              client === "codex" ? "toml" : "kimi",
            ),
          ),
          "magnt",
        ),
      ).toMatchObject(
        client === "codex"
          ? { tool_timeout_sec: 2521n }
          : { toolTimeoutMs: 2_520_001 },
      );
      expect(await readFile(`${config}.magnt.backup`, "utf8")).toBe(text);
      const realigned = await run(["doctor", "--client", client, "--json"]);
      expect(realigned.exitCode, realigned.stdout).toBe(0);
      if (provider !== "auto") {
        await writeRegistration(0);
        const invalidDoctor = await run([
          "doctor",
          "--client",
          client,
          "--json",
        ]);
        expect(invalidDoctor.exitCode).toBe(1);
        expect(invalidDoctor.json).toMatchObject({
          identity: {
            registrations: expect.arrayContaining([
              expect.objectContaining({
                client,
                state: "invalid",
                remediation: expect.stringContaining(setting),
              }),
            ]),
          },
        });
        const invalidSetup = await run(setupArguments);
        expect(invalidSetup.exitCode).toBe(1);
        expect(invalidSetup.stdout).toContain(setting);
        expect(await readFile(config, "utf8")).toBe(raised);
        expect(await readFile(`${config}.magnt.backup`, "utf8")).toBe(text);
      }
    },
  );

for (const invalidSetting of [
  { setting: "MAGNT_MCP_INPUT_SCHEMA_PROFILE", value: "unknown" },
  { setting: "MAGNT_GHIDRA_STARTUP_TIMEOUT_MS", value: "0" },
  { setting: "MAGNT_JEB_MCP_TIMEOUT_MS", value: "1.5" },
] as const)
  cliTest(
    `setup rejects malformed selected ${invalidSetting.setting} before writing`,
    async ({ cli }) => {
      const kimiHome = join(home, "kimi");
      await mkdir(kimiHome, { recursive: true });
      const config = join(kimiHome, "mcp.json");
      const environment = {
        HOME: home,
        USERPROFILE: home,
        XDG_CONFIG_HOME: join(home, ".config"),
        KIMI_CODE_HOME: kimiHome,
        ...missingHopperAndGhidraEnvironment(home),
        [invalidSetting.setting]: invalidSetting.value,
      };
      const result = await cli.run({
        arguments: [
          "setup",
          "--client",
          "kimi",
          "--skill=false",
          "--yes",
          "--json",
        ],
        cwd: home,
        environment,
      });
      expect(result.exitCode).toBe(1);
      expect(result.json).toMatchObject({
        status: "needs_human",
        plannedActions: [],
        appliedActions: [],
        remediation: expect.stringContaining(invalidSetting.setting),
      });
      expect(`${result.stdout}\n${result.stderr}`).toContain(
        invalidSetting.setting,
      );
      await expect(access(config)).rejects.toMatchObject({ code: "ENOENT" });
      await expect(access(`${config}.magnt.backup`)).rejects.toMatchObject({
        code: "ENOENT",
      });
    },
  );

cliTest(
  "public VS Code setup registers in VSCODE_APPDATA without changing the default configuration",
  async ({ cli }) => {
    const selectedData = join(home, "selected data");
    const config = join(selectedData, "Code", "User", "mcp.json");
    const defaultData =
      process.platform === "win32"
        ? join(home, "AppData", "Roaming")
        : process.platform === "darwin"
          ? join(home, "Library", "Application Support")
          : join(home, ".config");
    const defaultConfig = join(defaultData, "Code", "User", "mcp.json");
    const original = JSON.stringify({
      servers: { foreign: { command: "keep" } },
    });
    const defaultOriginal = JSON.stringify({
      servers: { defaultServer: { command: "untouched" } },
    });
    await mkdir(dirname(config), { recursive: true });
    await mkdir(dirname(defaultConfig), { recursive: true });
    await writeFile(config, original);
    await writeFile(defaultConfig, defaultOriginal);
    const setup = await cli.run({
      arguments: [
        "setup",
        "--client",
        "vscode",
        "--skill=false",
        "--yes",
        "--json",
      ],
      cwd: home,
      environment: {
        HOME: home,
        USERPROFILE: home,
        APPDATA: join(home, "AppData", "Roaming"),
        XDG_CONFIG_HOME: join(home, ".config"),
        VSCODE_APPDATA: selectedData,
        VSCODE_PORTABLE: "",
        ...missingHopperAndGhidraEnvironment(home),
      },
    });
    expect(setup.exitCode, setup.stdout + setup.stderr).toBe(0);
    expect(setup.json).toMatchObject({ status: "ready" });
    expect(JSON.parse(await readFile(config, "utf8"))).toMatchObject({
      servers: {
        foreign: { command: "keep" },
        magnt: {
          command: process.execPath,
          args: [resolve("scripts/magnt.mjs"), "mcp"],
        },
      },
    });
    expect(await readFile(`${config}.magnt.backup`, "utf8")).toBe(original);
    expect(await readFile(defaultConfig, "utf8")).toBe(defaultOriginal);
    await expect(access(`${defaultConfig}.magnt.backup`)).rejects.toMatchObject(
      {
        code: "ENOENT",
      },
    );
  },
);
