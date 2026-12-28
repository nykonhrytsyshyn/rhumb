/** Added to the web view by the Android app, see apps/native/android. */
export interface AndroidBridge {
  setDark(dark: boolean): void;
  setImmersive(immersive: boolean): void;
  topInset(): number;
}

export function androidBridge(): AndroidBridge | undefined {
  return (window as { RhumbAndroid?: AndroidBridge }).RhumbAndroid;
}
