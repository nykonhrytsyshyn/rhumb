import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "@octalmesh/octal-titan/index.css";
import { isTauri } from "@tauri-apps/api/core";

import { ErrorBoundary } from "@shared/lib/error-boundary";
import "@shared/styles";

import { App } from "./app";
import { CrashScreen } from "./crash-screen";
import { loadAppData } from "./load-app-data";

const container = document.getElementById("root");
if (container === null) {
  throw new Error("The #root element is missing from index.html");
}

const root = createRoot(container);

function render(): void {
  root.render(
    <StrictMode>
      <ErrorBoundary fallback={<CrashScreen />}>
        <App />
      </ErrorBoundary>
    </StrictMode>,
  );
}

if (isTauri()) {
  void loadAppData().then(render);
} else {
  render();
}
