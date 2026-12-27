// Where the Android tools live, shared by the scripts next to this file
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import process from "node:process";

export function sdk(...parts) {
  const home = process.env.ANDROID_HOME;

  if (!home || !existsSync(home)) {
    throw new Error("ANDROID_HOME is not set to the Android SDK folder.");
  }

  return join(home, ...parts);
}

export const adb = () => sdk("platform-tools", "adb");

export function java() {
  const home = process.env.JAVA_HOME;

  return home ? join(home, "bin", "java") : "java";
}

export function latestBuildTools() {
  const versions = readdirSync(sdk("build-tools")).sort((a, b) =>
    a.localeCompare(b, "en", { numeric: true }),
  );

  return sdk("build-tools", versions.at(-1));
}

export function run(command, args) {
  const { status, error } = spawnSync(command, args, { stdio: "inherit" });

  if (error || status !== 0) {
    throw error ?? new Error(`${command} exited with ${String(status)}`);
  }
}
