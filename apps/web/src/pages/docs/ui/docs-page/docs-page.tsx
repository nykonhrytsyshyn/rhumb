import { type JSX, useMemo } from "react";

import { IconFileText } from "@tabler/icons-react";
import { Link, useParams, useRouter } from "@tanstack/react-router";

import { DocsLayout } from "@widgets/docs-layout";
import { SiteShell } from "@widgets/site-shell";

import {
  useLocalizedPath,
  useRouteLanguage,
  useT,
  withLanguagePrefix,
} from "@shared/i18n";
import { usePaletteContribution } from "@shared/lib/command-palette";
import { usePageMeta } from "@shared/lib/use-page-meta";

import type { DocEntry } from "../../lib/doc-entry";
import { INDEX_SLUG, docPath, slugFromParams } from "../../lib/doc-path";
import { groupDocs } from "../../lib/group-docs";
import { loadDocs } from "../../lib/load-docs";
import { DOCS_COMPONENTS } from "../markdown";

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

  const router = useRouter();

  usePaletteContribution("docs", {
    order: 0,
    groups: [
      {
        heading: t("common.palette.docsGroup"),
        commands: entries.map((item) => ({
          id: `doc-${item.slug}`,
          label: item.title,
          icon: <IconFileText />,
          checked: item.slug === slug,
          run: () => void router.navigate({ to: localize(docPath(item.slug)) }),
        })),
      },
    ],
  });

  usePageMeta({
    title:
      entry === undefined || entry.slug === INDEX_SLUG
        ? (entry?.title ?? "404")
        : t("site.meta.docsTitle", { title: entry.title }),
    description: entry?.description ?? "",
    path: withLanguagePrefix(docPath(slug), language),
    language,
  });

  const navGroups = groups.map((group) => ({
    title: group.title,
    items: group.entries.map((item) => ({
      key: item.slug,
      title: item.title,
      to: localize(docPath(item.slug)),
      active: item.slug === slug,
    })),
  }));

  const toPagerEntry = (item: DocEntry | undefined) =>
    item && { title: item.title, to: localize(docPath(item.slug)) };

  return (
    <SiteShell back>
      <DocsLayout>
        <DocsLayout.Sidebar
          groups={navGroups}
          label={t("site.docs.sidebar")}
          menuLabel={t("site.docs.menu")}
        />

        <DocsLayout.Article>
          {entry === undefined ? (
            <DocsLayout.Prose>
              <h1>{t("site.docs.notFound")}</h1>
              <p>
                <Link to={localize("/docs/")}>{t("site.docs.back")}</Link>
              </p>
            </DocsLayout.Prose>
          ) : (
            <>
              {!entry.translated ? (
                <DocsLayout.Notice>
                  {t("site.docs.notTranslated")}
                </DocsLayout.Notice>
              ) : null}

              <DocsLayout.Prose>
                <entry.Content components={DOCS_COMPONENTS} />
              </DocsLayout.Prose>

              <DocsLayout.Pager
                previous={toPagerEntry(entries[index - 1])}
                next={toPagerEntry(entries[index + 1])}
                previousLabel={t("site.docs.previous")}
                nextLabel={t("site.docs.next")}
              />
            </>
          )}
        </DocsLayout.Article>

        <DocsLayout.Toc
          headings={entry?.toc ?? []}
          label={t("site.docs.toc")}
        />
      </DocsLayout>
    </SiteShell>
  );
}
