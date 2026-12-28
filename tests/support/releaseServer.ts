import { once } from "node:events";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { onTestFinished } from "vitest";

import { RELEASE_TAG_PREFIX } from "../../src/identity.js";

export const startReleaseServer = async (
  latest: (path: string) => {
    readonly location?: string;
    readonly status?: number;
  },
) => {
  const requests: string[] = [];
  const server = createServer((request, response) => {
    requests.push(`${request.method ?? ""} ${request.url ?? ""}`);
    const { location, status } = latest(request.url ?? "");
    response.writeHead(
      status ?? 302,
      location === undefined ? {} : { location },
    );
    response.end();
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  onTestFinished(() => {
    server.closeAllConnections();
    server.close();
  });
  const { port } = server.address() as AddressInfo;
  return { url: `http://127.0.0.1:${String(port)}/releases`, requests };
};

export const releaseLocation = (version: string): string =>
  `/releases/tag/${RELEASE_TAG_PREFIX}${version}`;
