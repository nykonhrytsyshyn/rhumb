import {
  Outlet,
  createRootRoute,
  createRoute,
  lazyRouteComponent,
} from "@tanstack/react-router";

import { EditorPage } from "@pages/editor";

import { DEFAULT_LANGUAGE, SUPPORTED_LANGUAGES } from "@shared/i18n";

import { RootLayout } from "./root-layout";

const rootRoute = createRootRoute({ component: RootLayout });

const LEGAL_SLUGS = ["privacy", "terms", "license"] as const;

function pagesOf(parent: typeof rootRoute | AnyLanguageRoute) {
  return [
    createRoute({
      getParentRoute: () => parent,
      path: "/",
      component: EditorPage,
    }),
    createRoute({
      getParentRoute: () => parent,
      path: "about",
      component: lazyRouteComponent(
        () => import("@pages/landing"),
        "LandingPage",
      ),
    }),
    createRoute({
      getParentRoute: () => parent,
      path: "docs",
      component: lazyRouteComponent(() => import("@pages/docs"), "DocsPage"),
    }),
    createRoute({
      getParentRoute: () => parent,
      path: "docs/$slug",
      component: lazyRouteComponent(() => import("@pages/docs"), "DocsPage"),
    }),
    ...LEGAL_SLUGS.map((slug) =>
      createRoute({
        getParentRoute: () => parent,
        path: slug,
        component: lazyRouteComponent(
          () => import("@pages/legal"),
          "LegalPage",
        ),
      }),
    ),
  ];
}

const languageLayouts = SUPPORTED_LANGUAGES.filter(
  (language) => language !== DEFAULT_LANGUAGE,
).map((language) =>
  createRoute({
    getParentRoute: () => rootRoute,
    path: language,
    component: Outlet,
  }),
);

type AnyLanguageRoute = (typeof languageLayouts)[number];

export const routeTree = rootRoute.addChildren([
  ...pagesOf(rootRoute),
  ...languageLayouts.map((layout) => layout.addChildren(pagesOf(layout))),
]);
