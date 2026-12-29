import type { ComponentProps, JSX } from "react";

import { useRouterState } from "@tanstack/react-router";

import { Article } from "@widgets/article";
import { SiteShell } from "@widgets/site-shell";

import {
  stripLanguagePrefix,
  useRouteLanguage,
  useT,
  withLanguagePrefix,
} from "@shared/i18n";
import { usePageMeta } from "@shared/lib/use-page-meta";

import { loadLegal } from "../lib/load-legal";

function ArticleLink(props: ComponentProps<"a">): JSX.Element {
  const external = props.href?.startsWith("http") === true;

  return (
    <a {...props} {...(external && { target: "_blank", rel: "noreferrer" })} />
  );
}

function ArticleTable(props: ComponentProps<"table">): JSX.Element {
  return (
    <div className="docs-table">
      <table {...props} />
    </div>
  );
}

const COMPONENTS = { a: ArticleLink, table: ArticleTable };

export function LegalPage(): JSX.Element | null {
  const t = useT();
  const language = useRouteLanguage();
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const slug = stripLanguagePrefix(pathname).replaceAll("/", "");
  const entry = loadLegal(language, slug);
  const { title, description } = entry?.metadata ?? {};

  usePageMeta({
    title: `${String(title)} · ${t("common.app.name")}`,
    description: String(description),
    path: withLanguagePrefix(`/${slug}/`, language),
    language,
  });

  if (entry === undefined) {
    return null;
  }

  return (
    <SiteShell back>
      <Article>
        <Article.Toc
          headings={entry.tableOfContents ?? []}
          label={t("site.legal.toc")}
        />

        <Article.Content>
          <entry.default components={COMPONENTS} />
        </Article.Content>
      </Article>
    </SiteShell>
  );
}
