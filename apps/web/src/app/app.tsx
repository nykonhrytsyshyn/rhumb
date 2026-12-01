import type { JSX } from "react";

import { RouterProvider } from "@tanstack/react-router";

import { ThemeProvider } from "@features/theme";

import { TooltipProvider } from "@shared/ui/tooltip";

import { router } from "./router/router";

export function App(): JSX.Element {
  return (
    <ThemeProvider>
      <TooltipProvider delay={300}>
        <RouterProvider router={router} />
      </TooltipProvider>
    </ThemeProvider>
  );
}
