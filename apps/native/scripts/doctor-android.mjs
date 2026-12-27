// Checks what an Android build needs and says how to fix what is missing
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import process from "node:process";

import { adb, java } from "./android-sdk.mjs";

let failed = false;

function check(name, fix, test) {
  let ok = false;

  try {
    ok = test();
  } catch {
    // A missing tool is a failed check
  }

  failed ||= !ok;
  process.stdout.write(
    ok ? `ok    ${name}\n` : `FAIL  ${name}\n      ${fix}\n`,
  );
}

check(
  "JDK 17 or 21",
  "Point JAVA_HOME at Android Studio's `jbr` folder.",
  () => {
    const { stderr } = spawnSync(java(), ["-version"], { encoding: "utf8" });

    return /version "(17|21)\./.test(stderr);
  },
);
check("ANDROID_HOME", "Set it to the SDK folder.", () =>
  existsSync(process.env.ANDROID_HOME ?? ""),
);
check("NDK_HOME", "Set it to ANDROID_HOME/ndk/<version>.", () =>
  existsSync(process.env.NDK_HOME ?? ""),
);
check(
  "Rust Android targets",
  "rustup target add aarch64-linux-android armv7-linux-androideabi i686-linux-android x86_64-linux-android",
  () => {
    const installed = execFileSync(
      "rustup",
      ["target", "list", "--installed"],
      {
        encoding: "utf8",
      },
    );

    return ["aarch64-linux", "armv7-linux", "i686-linux", "x86_64-linux"].every(
      (target) => installed.includes(`${target}-android`),
    );
  },
);
check(
  "Authorized device",
  "Enable USB debugging and accept the prompt on the phone (see `adb devices`).",
  () =>
    /\tdevice\r?$/m.test(
      execFileSync(adb(), ["devices"], { encoding: "utf8" }),
    ),
);

process.exitCode = failed ? 1 : 0;
