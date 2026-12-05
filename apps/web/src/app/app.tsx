import type { JSX } from "react";

import { RouterProvider } from "@tanstack/react-router";

import { ThemeProvider } from "@features/theme";

import { TooltipProvider } from "@shared/ui/tooltip";

import { router } from "./router/router";
import { useAgentSurface } from "./use-agent-surface";

export function App(): JSX.Element {
  useAgentSurface();

  return (
    <ThemeProvider>
      <TooltipProvider delay={300}>
        <RouterProvider router={router} />
      </TooltipProvider>
    </ThemeProvider>
  );
}
