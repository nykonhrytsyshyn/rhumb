// Packs the built desktop app as an unsigned MSIX
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import process from "node:process";
import { URL, fileURLToPath } from "node:url";

import { run } from "./android-sdk.mjs";

const path = (relative) =>
  fileURLToPath(new URL(`../${relative}`, import.meta.url));

function makeappx() {
  if (process.env.MAKEAPPX) {
    return process.env.MAKEAPPX;
  }

  const kits = join(
    process.env["ProgramFiles(x86)"] ?? "C:\\Program Files (x86)",
    "Windows Kits",
    "10",
    "bin",
  );
  const tool = readdirSync(kits)
    .sort((a, b) => b.localeCompare(a, "en", { numeric: true }))
    .map((version) => join(kits, version, "x64", "makeappx.exe"))
    .find((candidate) => existsSync(candidate));

  if (!tool) {
    throw new Error(`No makeappx.exe in ${kits}. Install the Windows SDK.`);
  }

  return tool;
}

const escape = (text) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const { version } = JSON.parse(readFileSync(path("package.json"), "utf8"));
const values = {
  identityName: process.env.MSSTORE_IDENTITY_NAME || "Nykon.Rhumb",
  publisher: process.env.MSSTORE_PUBLISHER || "CN=Nykon",
  publisherName: process.env.MSSTORE_PUBLISHER_NAME || "Nykon",
  displayName: process.env.MSSTORE_DISPLAY_NAME || "Rhumb",
  version: `${version}.0`,
};

const layout = path("dist-msix/layout");
const output = path(`dist-msix/Rhumb_${version}_x64.msix`);

rmSync(path("dist-msix"), { recursive: true, force: true });
mkdirSync(join(layout, "Assets"), { recursive: true });
copyFileSync(
  path("src-tauri/target/release/rhumb-native.exe"),
  join(layout, "rhumb-native.exe"),
);

for (const logo of ["StoreLogo", "Square150x150Logo", "Square44x44Logo"]) {
  copyFileSync(
    path(`src-tauri/icons/${logo}.png`),
    join(layout, "Assets", `${logo}.png`),
  );
}

writeFileSync(
  join(layout, "AppxManifest.xml"),
  readFileSync(path("src-tauri/windows/AppxManifest.xml"), "utf8").replace(
    /\{\{(\w+)\}\}/g,
    (_, key) => escape(values[key]),
  ),
);

run(makeappx(), ["pack", "/o", "/d", layout, "/p", output]);
process.stdout.write(`${output}\n`);
