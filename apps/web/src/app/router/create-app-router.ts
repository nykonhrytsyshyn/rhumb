import { type RouterHistory, createRouter } from "@tanstack/react-router";

import { withTrailingSlash, withoutTrailingSlash } from "./normalize-path";
import { RouteNotFound } from "./route-not-found";
import { routeTree } from "./route-tree";

export function createAppRouter(history?: RouterHistory) {
  return createRouter({
    routeTree,
    ...(history === undefined ? {} : { history }),
    trailingSlash: "always",
    rewrite: {
      input: ({ url }) => {
        url.pathname = withTrailingSlash(url.pathname);

        return url;
      },
      output: ({ url }) => {
        url.pathname = withoutTrailingSlash(url.pathname);

        return url;
      },
    },
    defaultPreload: "intent",
    scrollRestoration: true,
    defaultNotFoundComponent: RouteNotFound,
  });
}
