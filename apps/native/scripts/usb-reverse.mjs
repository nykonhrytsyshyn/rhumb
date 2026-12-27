// Lets the phone reach the dev server over the USB cable, past any firewall
import { adb, run } from "./android-sdk.mjs";

run(adb(), ["reverse", "tcp:5173", "tcp:5173"]);
