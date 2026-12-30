// Patches what `tauri android init` generates: our activity and launch screen,
// and native debug symbols in the bundle for Google Play
import {
  copyFileSync,
  cpSync,
  existsSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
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

const main = "src-tauri/gen/android/app/src/main";

copyFileSync(
  path("android/SplashView.kt"),
  path(`${main}/java/me/nykon/rhumb/SplashView.kt`),
);
cpSync(path("android/res"), path(`${main}/res`), { recursive: true });

const manifest = path(`${main}/AndroidManifest.xml`);
const declared = readFileSync(manifest, "utf8");

const appTheme = [...declared.matchAll(/android:theme="@style\/([^"]+)"/g)]
  .map((match) => match[1])
  .find((name) => name !== "Theme.Rhumb.Launch");

if (appTheme === undefined) {
  throw new Error(`No app theme in ${manifest}.`);
}

for (const values of ["values", "values-v31"]) {
  const file = path(`${main}/res/${values}/splash.xml`);

  writeFileSync(
    file,
    readFileSync(file, "utf8").replace("APP_THEME", appTheme),
  );
}

if (!declared.includes("Theme.Rhumb.Launch")) {
  const activity = 'android:name=".MainActivity"';

  if (!declared.includes(activity)) {
    throw new Error(`No MainActivity in ${manifest}.`);
  }

  writeFileSync(
    manifest,
    declared.replace(
      activity,
      `${activity}\n            android:theme="@style/Theme.Rhumb.Launch"`,
    ),
  );
}

const gradle = path("src-tauri/gen/android/app/build.gradle.kts");
const original = readFileSync(gradle, "utf8");
const ndk =
  '    System.getenv("NDK_HOME")?.let { home -> ndkPath = home; ndkVersion = Properties().apply { file("$home/source.properties").inputStream().use { load(it) } }.getProperty("Pkg.Revision") }\n';

let config = original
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
