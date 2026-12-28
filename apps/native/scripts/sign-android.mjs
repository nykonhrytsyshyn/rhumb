// Signs the release APK; `--install` also puts it on the connected device
import { existsSync, mkdirSync, readFileSync, readdirSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import process from "node:process";
import { URL, fileURLToPath } from "node:url";

import { adb, java, latestBuildTools, run } from "./android-sdk.mjs";

const path = (relative) =>
  fileURLToPath(new URL(`../${relative}`, import.meta.url));
const { version } = JSON.parse(readFileSync(path("package.json"), "utf8"));
const signed = path(`dist-android/Rhumb_${version}_android.apk`);

if (process.argv.includes("--install")) {
  run(adb(), ["install", "-r", signed]);
} else {
  const outputs = path("src-tauri/gen/android/app/build/outputs/apk");
  const unsigned = readdirSync(outputs, { recursive: true }).find((file) =>
    file.endsWith("release-unsigned.apk"),
  );

  if (!unsigned) {
    throw new Error(`No unsigned release APK in ${outputs}.`);
  }

  const own = process.env.ANDROID_KEYSTORE_PATH;
  const keystore = own ?? join(homedir(), ".android", "debug.keystore");

  if (!own && (process.env.CI || !existsSync(keystore))) {
    throw new Error("Set ANDROID_KEYSTORE_PATH to the release keystore.");
  }

  if (!own) {
    process.env.ANDROID_KEYSTORE_PASSWORD = "android";
  }

  mkdirSync(path("dist-android"), { recursive: true });
  run(java(), [
    "-jar",
    join(latestBuildTools(), "lib", "apksigner.jar"),
    "sign",
    "--ks",
    keystore,
    "--ks-key-alias",
    own ? process.env.ANDROID_KEY_ALIAS : "androiddebugkey",
    "--ks-pass",
    "env:ANDROID_KEYSTORE_PASSWORD",
    "--out",
    signed,
    join(outputs, unsigned),
  ]);
  process.stdout.write(`${signed}\n`);
}
