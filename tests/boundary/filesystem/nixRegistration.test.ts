import { dirname, join } from "node:path";
import { beforeEach, expect, it, vi } from "vitest";
import {
  nixRegistrationLauncher,
  removedReaInstallation,
} from "../../../src/application/InstalledReaPackage.js";

const fixture = vi.hoisted(() => ({
  files: new Map<string, string>(),
  links: new Map<string, string>(),
  scripts: new Map<string, string>(),
  reads: new Set<string>(),
}));

beforeEach(() => {
  fixture.files.clear();
  fixture.links.clear();
  fixture.scripts.clear();
  fixture.reads.clear();
});
vi.mock("node:fs", async (importOriginal) => {
  const original = await importOriginal<typeof import("node:fs")>();
  return {
    ...original,
    accessSync: (...args: Parameters<typeof original.accessSync>) => {
      const path = String(args[0]);
      if (!fixture.files.has(path) && !fixture.links.has(path))
        original.accessSync(...args);
    },
    readFileSync: (...args: Parameters<typeof original.readFileSync>) =>
      fixture.files.get(String(args[0])) ?? original.readFileSync(...args),
    readlinkSync: (...args: Parameters<typeof original.readlinkSync>) => {
      fixture.reads.add(String(args[0]));
      return (
        fixture.links.get(String(args[0])) ?? original.readlinkSync(...args)
      );
    },
    realpathSync: Object.assign(
      (...args: Parameters<typeof original.realpathSync>) =>
        fixture.links.get(String(args[0])) ?? original.realpathSync(...args),
      {
        native: (...args: Parameters<typeof original.realpathSync.native>) =>
          fixture.scripts.get(String(args[0])) ??
          fixture.links.get(String(args[0])) ??
          original.realpathSync.native(...args),
      },
    ),
    statSync: (...args: Parameters<typeof original.statSync>) => {
      const content = fixture.files.get(String(args[0]));
      return content === undefined
        ? original.statSync(...args)
        : ({
            isFile: () => true,
            size: Buffer.byteLength(content),
          } as unknown as ReturnType<typeof original.statSync>);
    },
  };
});

const store = "/nix/store/0123456789abcdfghijklmnpqrsvwxyz";
const node = store + "-rea-nodejs-24.24.0/bin/node";
const app = store + "-magnt-7.1.0/bin/magnt";
const prerelease = store + "-magnt-7.2.0-rc.1/bin/magnt";

const addScript = (version: string) => {
  const root = `${store}-magnt-${version}`;
  const script = root + "/lib/node_modules/magnt/scripts/magnt.mjs";
  fixture.files.set(script, `#!${node}\n`);
  return { root, script };
};

const installRea = (version: string, bin = "magnt") => {
  const { root, script } = addScript(version);
  fixture.links.set(root + "/bin/" + bin, script);
  fixture.files.set(
    root + "/lib/node_modules/magnt/package.json",
    JSON.stringify({ name: "magnt", bin: { magnt: "scripts/magnt.mjs" } }),
  );
  return script;
};
it.each([app, app + "-agents", prerelease, prerelease + "-agents"])(
  "recognizes a collected magnt launcher %s",
  (script) => {
    expect(removedReaInstallation(node, script, "linux")).toBe("nix");
  },
);
it.each([
  ["/usr/bin/node", app],
  [node.replace("rea-nodejs", "nodejs"), app],
  [node, app.replace("magnt", "other")],
  [node, app.replace("7.1.0", "7")],
  [node, app.replace("7.1.0", "7.1.0-01")],
  [node, app.replace("abc", "abc\\")],
  [node, app.replace("123", "1234")],
  [node, app.replace("abc", "abe")],
  [node, app.replace("bin/magnt", "bin/other")],
  [node, app.replace("bin/magnt", "lib/../bin/magnt")],
  [node, "/elsewhere" + app],
] as const)("leaves lookalike launcher %# unclaimed", (runtime, script) => {
  expect(removedReaInstallation(runtime, script, "linux")).toBeUndefined();
});
it("keeps the store convention specific to Linux", () => {
  expect(removedReaInstallation(node, app, "darwin")).toBeUndefined();
});
it.each(["7.1.0", "7.2.0-rc.1"])(
  "recognizes a Home Manager profile launcher for %s",
  (version) => {
    const script = installRea(version);
    const launcher = "/profiles/home/.nix-profile/bin/magnt";
    fixture.links.set(
      "/profiles/home/.nix-profile",
      store + "-home-manager-path",
    );
    fixture.links.set(launcher, script);
    expect(nixRegistrationLauncher(launcher, node, "linux")).toEqual({
      kind: "profile",
      path: launcher,
    });
  },
);

it("declines a profile launcher without a package manifest", () => {
  const profile = "/profiles/no-manifest";
  const launcher = profile + "/bin/magnt";
  const { script } = addScript("7.1.0");
  fixture.links.set(profile, store + "-profile");
  fixture.links.set(launcher, script);
  expect(nixRegistrationLauncher(launcher, node, "linux")).toBeUndefined();
});

it("follows a symlinked launcher to the Nix profile it selects", () => {
  const script = installRea("7.1.0");
  const profileLauncher = "/profiles/home/.nix-profile/bin/magnt";
  const alias = "/profiles/home/.local/bin/magnt";
  fixture.links.set(
    "/profiles/home/.nix-profile",
    store + "-home-manager-path",
  );
  fixture.links.set(profileLauncher, script);
  fixture.links.set(dirname(alias), dirname(alias));
  fixture.links.set(alias, profileLauncher);
  fixture.scripts.set(alias, script);
  expect(nixRegistrationLauncher(alias, node, "linux")).toEqual({
    kind: "profile",
    path: profileLauncher,
  });
});

it("follows a relative launcher link from its real directory", () => {
  const script = installRea("7.1.0");
  const home = "/profiles/relative";
  const profileLauncher = join(home, ".nix-profile/bin/magnt");
  const alias = join(home, ".local/bin/magnt");
  const physicalBin = join(home, "dotfiles/tools/bin");
  fixture.links.set(join(home, ".nix-profile"), store + "-home-manager-path");
  fixture.links.set(profileLauncher, script);
  fixture.links.set(dirname(alias), physicalBin);
  fixture.links.set(
    join(physicalBin, "magnt"),
    "../../../.nix-profile/bin/magnt",
  );
  fixture.scripts.set(alias, script);
  expect(nixRegistrationLauncher(alias, node, "linux")).toEqual({
    kind: "profile",
    path: profileLauncher,
  });
});

it.each(["magnt", "magnt"])(
  "follows a directory link to the selected profile's %s",
  (bin) => {
    const root = "/profiles/example";
    const location = root + "/selected profile";
    const script = installRea("7.2.0", bin);
    const launcher = location + "/bin/" + bin;
    const alias = root + "/tools/bin/" + bin;
    fixture.links.set(root, root);
    fixture.links.set(root + "/tools", root + "/toolchain");
    fixture.links.set(root + "/toolchain/bin", "../active");
    fixture.links.set(root + "/active", location + "/bin");
    fixture.links.set(location, store + "-profile");
    for (const path of [launcher, alias, root + "/active/" + bin])
      fixture.links.set(path, script);
    expect(nixRegistrationLauncher(alias, node, "linux")).toEqual({
      kind: "profile",
      path: launcher,
    });
    expect(nixRegistrationLauncher(alias, node, "darwin")).toBeUndefined();
    expect(
      nixRegistrationLauncher(
        alias,
        node.replace("24.24.0", "24.25.0"),
        "linux",
      ),
    ).toBeUndefined();
    fixture.links.set(alias, store + "-other/bin/magnt");
    expect(nixRegistrationLauncher(alias, node, "linux")).toBeUndefined();
  },
);

it("stops a directory link cycle before reaching an unrelated launcher", () => {
  const root = "/profiles/cycle";
  fixture.links.set(root, root);
  fixture.links.set(root + "/links", root + "/more");
  fixture.links.set(root + "/more", root + "/links");
  const script = installRea("7.3.0");
  for (const dir of ["links", "more"])
    fixture.links.set(root + "/" + dir + "/magnt", script);
  expect(
    nixRegistrationLauncher(root + "/links/magnt", node, "linux"),
  ).toBeUndefined();
});

it("does not read links for a non-magnt command in a Nix runtime", () => {
  const path = "/profiles/other/tool";
  fixture.scripts.set(path, store + "-other/bin/tool");
  fixture.links.set(dirname(path), "/profiles/other");
  expect(nixRegistrationLauncher(path, node, "linux")).toBeUndefined();
  expect([...fixture.reads]).toEqual([]);
});

it("declines a file alias if its target selects a different magnt installation", () => {
  const profile = "/profiles/alternate";
  const path = "/profiles/shared/selected";
  const command = profile + "/bin/magnt";
  const selected = installRea("7.2.1");
  const other = installRea("7.2.2");
  fixture.links.set(dirname(path), dirname(path));
  fixture.links.set(profile, store + "-profile");
  fixture.links.set(path, command);
  fixture.scripts.set(path, selected);
  fixture.scripts.set(command, other);
  expect(nixRegistrationLauncher(path, node, "linux")).toBeUndefined();
});
