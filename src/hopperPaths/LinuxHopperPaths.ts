import { appendCallerPath } from "../filesystem/callerPath.js";

const linuxHopperLauncherPath = (home: string): string =>
  appendCallerPath(home, ".local/share/magnt/hopper/bin/Hopper", "linux");

export const MAGNT_MANAGED_LINUX_HOPPER_LAUNCHER = "/opt/hopper/bin/Hopper";

const systemLinuxHopperLauncherCandidates: readonly string[] = [
  "/opt/hopper-v4/bin/hopper",
  "/usr/bin/hopper",
];

export const linuxHopperLauncherCandidates = (
  home: string | undefined,
): readonly string[] => [
  MAGNT_MANAGED_LINUX_HOPPER_LAUNCHER,
  ...(home === undefined
    ? []
    : [linuxHopperLauncherPath(home), ...systemLinuxHopperLauncherCandidates]),
];
