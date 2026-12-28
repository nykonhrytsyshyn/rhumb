import type { JSX } from "react";

import { Outlet } from "@tanstack/react-router";

import { CommandPalette } from "@widgets/command-palette";

export function RootLayout(): JSX.Element {
  return (
    <>
      <Outlet />
      <CommandPalette />
    </>
  );
}
