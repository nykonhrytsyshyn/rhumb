import { type RouterHistory, createRouter } from "@tanstack/react-router";

import { trackNavigation } from "@shared/lib/last-navigation";

import { withTrailingSlash, withoutTrailingSlash } from "./normalize-path";
import { RouteNotFound } from "./route-not-found";
import { routeTree } from "./route-tree";

const trailingSlashRewrite = {
  input: ({ url }: { url: URL }) => {
    url.pathname = withTrailingSlash(url.pathname);

    return url;
  },
  output: ({ url }: { url: URL }) => {
    url.pathname = withoutTrailingSlash(url.pathname);

    return url;
  },
};

function keepsSlashesInAddress(): boolean {
  return typeof window === "undefined" || window.location.protocol !== "tauri:";
}

export function createAppRouter(history?: RouterHistory) {
  const router = createRouter({
    routeTree,
    ...(history === undefined ? {} : { history }),
    trailingSlash: "always",
    ...(keepsSlashesInAddress() ? { rewrite: trailingSlashRewrite } : {}),
    defaultPreload: "intent",
    scrollRestoration: true,
    scrollToTopSelectors: ["body"],
    defaultNotFoundComponent: RouteNotFound,
  });

  trackNavigation(router.history);

  return router;
}
