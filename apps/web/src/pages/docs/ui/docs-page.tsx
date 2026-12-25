import { type JSX, useMemo } from "react";

import { Link, useParams } from "@tanstack/react-router";

import { SiteShell } from "@widgets/site-shell";

import {
  useLocalizedPath,
  useRouteLanguage,
  useT,
  withLanguagePrefix,
} from "@shared/i18n";
import { usePageMeta } from "@shared/lib/use-page-meta";

import { INDEX_SLUG, docPath, slugFromParams } from "../lib/doc-path";
import { groupDocs } from "../lib/group-docs";
import { loadDocs } from "../lib/load-docs";
import { DOCS_COMPONENTS } from "./docs-components";
import { DocsPager } from "./docs-pager";
import "./docs-prose.css";
import { DocsSidebar } from "./docs-sidebar";
import { DocsToc } from "./docs-toc";

export function DocsPage(): JSX.Element {
  const t = useT();
  const language = useRouteLanguage();
  const localize = useLocalizedPath();
  const params: unknown = useParams({ strict: false });
  const slug = slugFromParams(params);

  const entries = useMemo(() => loadDocs(language), [language]);
  const groups = useMemo(() => groupDocs(entries), [entries]);
  const index = entries.findIndex((entry) => entry.slug === slug);
  const entry = entries[index];

  usePageMeta({
    title:
      entry === undefined || entry.slug === INDEX_SLUG
        ? (entry?.title ?? "404")
        : t("site.meta.docsTitle", { title: entry.title }),
    description: entry?.description ?? "",
    path: withLanguagePrefix(docPath(slug), language),
    language,
  });

  return (
    <SiteShell back>
      <div className="mx-auto grid max-w-7xl border-x lg:grid-cols-[16rem_minmax(0,1fr)] xl:grid-cols-[16rem_minmax(0,1fr)_16rem]">
        <DocsSidebar groups={groups} current={slug} />

        <article className="flex min-w-0 flex-col justify-between">
          {entry === undefined ? (
            <div className="docs-prose px-6 pt-10 pb-10 md:px-10 md:pb-14 lg:pt-24">
              <h1>{t("site.docs.notFound")}</h1>
              <p>
                <Link to={localize("/docs/")}>{t("site.docs.back")}</Link>
              </p>
            </div>
          ) : (
            <>
              {!entry.translated ? (
                <p className="mb-6 border bg-muted px-4 py-3 text-sm text-muted-foreground">
                  {t("site.docs.notTranslated")}
                </p>
              ) : null}

              <div className="docs-prose px-6 pt-10 pb-10 md:px-10 md:pb-14 lg:pt-24">
                <entry.Content components={DOCS_COMPONENTS} />
              </div>

              <DocsPager
                previous={entries[index - 1]}
                next={entries[index + 1]}
              />
            </>
          )}
        </article>

        <DocsToc headings={entry?.toc ?? []} />
      </div>
    </SiteShell>
  );
}
