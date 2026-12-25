import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "@octalmesh/octal-titan/index.css";

import { ErrorBoundary } from "@shared/lib/error-boundary";
import "@shared/styles";

import { App } from "./app";
import { CrashScreen } from "./crash-screen";

const container = document.getElementById("root");
if (container === null) {
  throw new Error("The #root element is missing from index.html");
}

createRoot(container).render(
  <StrictMode>
    <ErrorBoundary fallback={<CrashScreen />}>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);
