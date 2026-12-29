// Patches what `tauri android init` generates: our activity, and native debug
// symbols in the bundle for Google Play
import { copyFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { URL, fileURLToPath } from "node:url";

const path = (relative) =>
  fileURLToPath(new URL(`../${relative}`, import.meta.url));
const target = path(
  "src-tauri/gen/android/app/src/main/java/me/nykon/rhumb/MainActivity.kt",
);

if (!existsSync(target)) {
  throw new Error(`No ${target}. Run \`pnpm native:android:init\` first.`);
}

copyFileSync(path("android/MainActivity.kt"), target);

const gradle = path("src-tauri/gen/android/app/build.gradle.kts");
const original = readFileSync(gradle, "utf8");
// Both, or AGP rejects an NDK other than its default one
const ndk =
  '    System.getenv("NDK_HOME")?.let { home -> ndkPath = home; ndkVersion = Properties().apply { file("$home/source.properties").inputStream().use { load(it) } }.getProperty("Pkg.Revision") }\n';

let config = original
  // Tauri puts these under `debug`, but they apply to release too: AGP then
  // neither strips the libraries nor extracts their symbols
  .replace(/^.*jniLibs\.keepDebugSymbols.*\r?\n/gm, "")
  .replace(/^.*System\.getenv\("NDK_HOME"\).*\r?\n/gm, "")
  .replace(/^android \{\r?\n/m, (opening) => opening + ndk);

if (!config.includes("debugSymbolLevel")) {
  config = config.replace(
    /getByName\("release"\) \{\r?\n/,
    (opening) =>
      `${opening}            ndk.debugSymbolLevel = "SYMBOL_TABLE"\n`,
  );
}

if (!config.includes("debugSymbolLevel") || !config.includes(ndk)) {
  throw new Error(`Cannot set up debug symbols in ${gradle}.`);
}

if (config !== original) {
  writeFileSync(gradle, config);
}
