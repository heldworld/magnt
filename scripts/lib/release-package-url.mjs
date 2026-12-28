/** @param {{ name: string; version: string; repository: { url: string } }} packageJson */
export function releasePackageUrls({ name, version, repository }) {
  const releases = `${repository.url.replace(/^git\+/u, "").replace(/\.git$/u, "")}/releases`;
  return {
    latest: `${releases}/latest/download/${name}.tgz`,
    pinned: `${releases}/download/${name}-${version}/${name}.tgz`,
  };
}
