import { type RouterHistory, createRouter } from "@tanstack/react-router";

import { NotFoundPage } from "@pages/not-found";

import { routeTree } from "./route-tree";

export function createAppRouter(history?: RouterHistory) {
  return createRouter({
    routeTree,
    ...(history === undefined ? {} : { history }),
    trailingSlash: "always",
    rewrite: {
      input: ({ url }) => {
        if (!url.pathname.endsWith("/")) {
          url.pathname = `${url.pathname}/`;
        }

        return url;
      },
    },
    defaultPreload: "intent",
    scrollRestoration: true,
    defaultNotFoundComponent: NotFoundPage,
  });
}
