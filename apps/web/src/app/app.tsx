import type { JSX } from "react";

import { RouterProvider } from "@tanstack/react-router";

import { TitleBar } from "@widgets/title-bar";

import { ThemeProvider } from "@features/theme";

import { useT } from "@shared/i18n";
import { hasCustomTitleBar } from "@shared/lib/custom-title-bar";
import { Toaster } from "@shared/ui/toast";
import { TooltipProvider } from "@shared/ui/tooltip";

import { MENUS } from "./menu/menus";
import { useNativeMenu } from "./menu/use-native-menu";
import { router } from "./router/router";
import { useAgentSurface } from "./use-agent-surface";
import { useAndroidBars } from "./use-android-bars";
import { useUpdateNotice } from "./use-update-notice";

export function App(): JSX.Element {
  useAgentSurface();
  useNativeMenu();
  useAndroidBars();
  useUpdateNotice();

  return (
    <ThemeProvider>
      <TooltipProvider delay={300}>
        {hasCustomTitleBar() && <TitleBar menus={MENUS} />}
        <RouterProvider router={router} />
        <Toaster closeLabel={useT()("common.toast.close")} />
      </TooltipProvider>
    </ThemeProvider>
  );
}
