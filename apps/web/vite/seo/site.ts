import { readFileSync } from "node:fs";
import path from "node:path";

export interface SiteInfo {
  readonly name: string;
  readonly origin: string;
  readonly version: string;
  readonly license: string;
  readonly repository: string;
  readonly author: { readonly name: string; readonly url: string };
}

interface RootManifest {
  readonly version: string;
  readonly homepage: string;
  readonly license: string;
  readonly repository: { readonly url: string };
}

export function readSite(webRoot: string): SiteInfo {
  const manifest = JSON.parse(
    readFileSync(path.resolve(webRoot, "..", "..", "package.json"), "utf8"),
  ) as RootManifest;

  return {
    name: "Rhumb",
    origin: manifest.homepage.replace(/\/$/, ""),
    version: manifest.version,
    license: manifest.license,
    repository: manifest.repository.url
      .replace(/^git\+/, "")
      .replace(/\.git$/, ""),
    author: { name: "Nykon Hrytsyshyn", url: "https://nykon.me" },
  };
}
