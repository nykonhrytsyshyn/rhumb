import { type JSX, useEffect } from "react";

import { useRouterState } from "@tanstack/react-router";

import { NotFoundPage } from "@pages/not-found";

import { isFilePath } from "@shared/lib/is-file-path";

const RELOAD_KEY = "rhumb:file-reload";
const RELOAD_WINDOW_MS = 5000;

function reloadedJustNow(pathname: string): boolean {
  try {
    const [path, time] = (
      window.sessionStorage.getItem(RELOAD_KEY) ?? ""
    ).split("|");

    return path === pathname && Date.now() - Number(time) < RELOAD_WINDOW_MS;
  } catch {
    return true;
  }
}

export function RouteNotFound(): JSX.Element | null {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const file = isFilePath(pathname);
  const retry = file && !reloadedJustNow(pathname);

  useEffect(() => {
    if (!retry) {
      return;
    }

    try {
      window.sessionStorage.setItem(
        RELOAD_KEY,
        `${pathname}|${String(Date.now())}`,
      );
    } catch {
      return;
    }

    window.location.assign(pathname);
  }, [retry, pathname]);

  return retry ? null : <NotFoundPage />;
}
