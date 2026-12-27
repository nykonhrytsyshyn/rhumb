import type { JSX } from "react";

import { RouterProvider } from "@tanstack/react-router";

import { TitleBar } from "@widgets/title-bar";

import { ThemeProvider } from "@features/theme";

import { hasCustomTitleBar } from "@shared/lib/custom-title-bar";
import { TooltipProvider } from "@shared/ui/tooltip";

import { MENUS } from "./menu/menus";
import { useNativeMenu } from "./menu/use-native-menu";
import { router } from "./router/router";
import { useAgentSurface } from "./use-agent-surface";
import { useAndroidBars } from "./use-android-bars";

export function App(): JSX.Element {
  useAgentSurface();
  useNativeMenu();
  useAndroidBars();

  return (
    <ThemeProvider>
      <TooltipProvider delay={300}>
        {hasCustomTitleBar() && <TitleBar menus={MENUS} />}
        <RouterProvider router={router} />
      </TooltipProvider>
    </ThemeProvider>
  );
}
