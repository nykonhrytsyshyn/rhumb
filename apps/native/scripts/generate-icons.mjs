import { execFileSync } from "node:child_process";
import console from "node:console";
import { cpSync, existsSync, rmSync } from "node:fs";
import path from "node:path";
import process from "node:process";

const DESKTOP_ICON = "assets/icon-rounded-512.png";
const IOS_ICON = "assets/icon-512.png";
const ANDROID_ICON = "assets/icon-android-512.png";
const TMP_DIR = ".tmp-icons";

const ICONS_DIR = path.join("src-tauri", "icons");
const ANDROID_RES_DIR = path.join(
  "src-tauri",
  "gen",
  "android",
  "app",
  "src",
  "main",
  "res",
);

function runTauriIcon(args) {
  if (process.platform === "win32") {
    execFileSync(
      process.env.ComSpec ?? "cmd.exe",
      ["/d", "/s", "/c", "pnpm", "exec", "tauri", "icon", ...args],
      { stdio: "inherit" },
    );
    return;
  }

  execFileSync("pnpm", ["exec", "tauri", "icon", ...args], {
    stdio: "inherit",
  });
}

try {
  console.log("Generating desktop icons (rounded)...");
  runTauriIcon([DESKTOP_ICON]);

  console.log("Generating iOS icons (square)...");
  rmSync(TMP_DIR, { recursive: true, force: true });
  runTauriIcon([IOS_ICON, "-o", TMP_DIR]);

  const tmpIos = path.join(TMP_DIR, "ios");
  if (existsSync(tmpIos)) {
    const targetIos = path.join(ICONS_DIR, "ios");

    rmSync(targetIos, { recursive: true, force: true });
    cpSync(tmpIos, targetIos, { recursive: true });

    console.log(`Updated ${targetIos}`);
  }

  console.log("Generating Android icons (square, padded)...");
  rmSync(TMP_DIR, { recursive: true, force: true });
  runTauriIcon([ANDROID_ICON, "-o", TMP_DIR]);

  const tmpAndroid = path.join(TMP_DIR, "android");
  if (existsSync(tmpAndroid)) {
    if (existsSync(ANDROID_RES_DIR)) {
      cpSync(tmpAndroid, ANDROID_RES_DIR, { recursive: true, force: true });
      console.log(`Updated ${ANDROID_RES_DIR}`);
    }

    const iconsAndroid = path.join(ICONS_DIR, "android");
    if (existsSync(iconsAndroid)) {
      cpSync(tmpAndroid, iconsAndroid, { recursive: true, force: true });
      console.log(`Updated ${iconsAndroid}`);
    }
  }

  console.log("Done: Icons generated.");
} finally {
  rmSync(TMP_DIR, { recursive: true, force: true });
}
