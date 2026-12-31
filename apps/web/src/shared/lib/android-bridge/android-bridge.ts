/** Added to the web view by the Android app, see apps/native/android. */
export interface AndroidBridge {
  ready(): void;
  setDark(dark: boolean): void;
  setTheme(theme: "dark" | "light" | "system"): void;
  setImmersive(immersive: boolean): void;
  topInset(): number;
}

export function androidBridge(): AndroidBridge | undefined {
  return (window as { RhumbAndroid?: AndroidBridge }).RhumbAndroid;
}
