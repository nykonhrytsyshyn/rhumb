# @rhumb/native

Tauri shell around `apps/web`. All commands run from the repository root.

| Command                       | What it does                               |
|-------------------------------|--------------------------------------------|
| `pnpm native:dev`             | Desktop app with hot reload                |
| `pnpm native:build`           | Desktop installers                         |
| `pnpm native:android:init`    | Creates `src-tauri/gen/android` (once)     |
| `pnpm native:android:doctor`  | Checks the Android toolchain               |
| `pnpm native:android:dev:usb` | Hot reload over USB, no firewall rules     |
| `pnpm native:android:apk`     | Signed APK in `apps/native/dist-android`   |
| `pnpm native:android:install` | Installs that APK                          |
| `pnpm native:android:dev`     | Hot reload on a phone or emulator          |
| `pnpm native:android:run`     | Builds and installs on a phone or emulator |
| `pnpm native:android:build`   | APK files                                  |
| `pnpm native:ios:*`           | Same for iOS, macOS with Xcode only        |
| `pnpm native:info`            | Shows what the toolchain is missing        |

## Store packages

`pnpm native:android:aab` builds the Google Play bundle and `pnpm native:msix`
the Microsoft Store package (on Windows). "Releasing: Native Apps" builds both
and keeps them as artifacts of the run; upload them to the store by hand.

The MSIX is unsigned, as the Store signs it. To try it, unpack it and, with
Developer Mode on, run `Add-AppxPackage -Register AppxManifest.xml`.

## Android setup (Windows)

1. In Android Studio's SDK Manager install SDK Platform, Platform-Tools,
   Build-Tools, Command-line Tools and NDK (Side by side).
2. Set the variables in PowerShell, then restart the terminal:

```powershell
[Environment]::SetEnvironmentVariable("JAVA_HOME", "C:\Program Files\Android\Android Studio\jbr", "User")
[Environment]::SetEnvironmentVariable("ANDROID_HOME", "$env:LocalAppData\Android\Sdk", "User")
$ndk = Get-ChildItem -Name "$env:LocalAppData\Android\Sdk\ndk" | Select-Object -Last 1
[Environment]::SetEnvironmentVariable("NDK_HOME", "$env:LocalAppData\Android\Sdk\ndk\$ndk", "User")
rustup target add aarch64-linux-android armv7-linux-androideabi i686-linux-android x86_64-linux-android
```

3. Enable USB debugging on the phone, then run `pnpm native:android:init` and
   `pnpm native:android:dev:usb`.

Without `ANDROID_KEYSTORE_PATH` a local APK is signed with the debug key;
uninstall it before installing a release from GitHub.

## Release signing

Create the key once and keep it: an APK signed with another key cannot update
the installed app.

```bash
keytool -genkeypair -keystore release.jks -alias rhumb -keyalg RSA -keysize 4096 -validity 10000
```

Repository secrets: `ANDROID_KEYSTORE_BASE64` (the file in base64),
`ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`.
