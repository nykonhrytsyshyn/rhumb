/* eslint-disable */
/*
 * Serves precached pages to navigations while ignoring `Vary`.
 *
 * The edge worker marks every page with `Vary: Accept` (HTML and Markdown share
 * one URL). Workbox precaches pages with `Accept: *\/*`, so a later navigation
 * (`Accept: text/html,...`) never matches that entry, the precache route falls
 * back to the network and the page fails offline with ERR_FAILED.
 *
 * Loaded through `workbox.importScripts`, so this listener runs before
 * Workbox's own routes. Anything it does not recognize is left to them.
 */
self.addEventListener("fetch", (event) => {
  const { request } = event;

  if (request.mode !== "navigate" || request.method !== "GET") {
    return;
  }

  const url = new URL(request.url);

  if (
    url.origin !== self.location.origin ||
    (/\.[a-z0-9]+$/i.test(url.pathname) && !/\.html$/i.test(url.pathname)) ||
    /^\/(\.well-known|agents)\//.test(url.pathname)
  ) {
    return;
  }

  const page = /\.html$/i.test(url.pathname)
    ? url.pathname
    : url.pathname.endsWith("/")
      ? `${url.pathname}index.html`
      : `${url.pathname}/index.html`;

  event.respondWith(
    (async () => {
      const names = (await caches.keys()).filter((name) =>
        name.startsWith("workbox-precache-"),
      );
      const options = { ignoreSearch: true, ignoreVary: true };

      for (const name of names) {
        const cache = await caches.open(name);
        const hit =
          (await cache.match(new URL(page, url.origin), options)) ??
          (await cache.match(new URL("/index.html", url.origin), options));

        if (hit) {
          return hit;
        }
      }

      return fetch(request);
    })(),
  );
});
