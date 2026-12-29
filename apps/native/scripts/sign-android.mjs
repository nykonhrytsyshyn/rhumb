// Signs the release APK, or with `--bundle` the AAB for Google Play;
// `--install` puts the APK on the connected device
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
  const bundle = process.argv.includes("--bundle");
  const outputs = path(
    `src-tauri/gen/android/app/build/outputs/${bundle ? "bundle" : "apk"}`,
  );
  const suffix = bundle ? "release.aab" : "release-unsigned.apk";
  const unsigned = readdirSync(outputs, { recursive: true }).find((file) =>
    file.endsWith(suffix),
  );

  if (!unsigned) {
    throw new Error(`No ${suffix} in ${outputs}.`);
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
  const alias = own ? process.env.ANDROID_KEY_ALIAS : "androiddebugkey";

  if (bundle) {
    const output = path(`dist-android/Rhumb_${version}_android.aab`);

    run(
      process.env.JAVA_HOME
        ? join(process.env.JAVA_HOME, "bin", "jarsigner")
        : "jarsigner",
      [
        "-keystore",
        keystore,
        "-storepass:env",
        "ANDROID_KEYSTORE_PASSWORD",
        "-sigalg",
        "SHA256withRSA",
        "-digestalg",
        "SHA-256",
        "-signedjar",
        output,
        join(outputs, unsigned),
        alias,
      ],
    );
    process.stdout.write(`${output}\n`);
  } else {
    run(java(), [
      "-jar",
      join(latestBuildTools(), "lib", "apksigner.jar"),
      "sign",
      "--ks",
      keystore,
      "--ks-key-alias",
      alias,
      "--ks-pass",
      "env:ANDROID_KEYSTORE_PASSWORD",
      "--out",
      signed,
      join(outputs, unsigned),
    ]);
    process.stdout.write(`${signed}\n`);
  }
}
