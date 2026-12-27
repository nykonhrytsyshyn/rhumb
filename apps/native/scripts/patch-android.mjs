// Copies our activity over the one `tauri android init` generates
import { copyFileSync, existsSync } from "node:fs";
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
