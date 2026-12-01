import { SEO_COPY, SEO_LANGUAGES, type SeoLanguage } from "./content";
import { escapeHtml, jsonForScript } from "./markers";
import type { SiteInfo } from "./site";

const OG_IMAGE = "/assets/og-image.png";

const ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1";

export interface PageSpec {
  readonly language: SeoLanguage;
  readonly path: string;
  readonly title: string;
  readonly description: string;
  readonly type: "website" | "article";
  readonly alternates: readonly {
    readonly language: SeoLanguage;
    readonly path: string;
  }[];
  readonly structured: unknown;
}

function absolute(site: SiteInfo, pathname: string): string {
  return `${site.origin}${pathname}`;
}

export function siteGraph(site: SiteInfo): readonly unknown[] {
  return [
    {
      "@type": "WebSite",
      "@id": `${site.origin}/#website`,
      url: `${site.origin}/`,
      name: site.name,
      inLanguage: SEO_LANGUAGES,
      publisher: { "@id": `${site.origin}/#author` },
    },
    {
      "@type": "Person",
      "@id": `${site.origin}/#author`,
      name: site.author.name,
      url: site.author.url,
    },
  ];
}

export function applicationData(
  site: SiteInfo,
  language: SeoLanguage,
): unknown {
  const copy = SEO_COPY[language];

  return {
    "@type": "WebApplication",
    "@id": `${site.origin}/#app`,
    name: site.name,
    url: absolute(site, copy.path),
    description: copy.description,
    applicationCategory: "DesignApplication",
    operatingSystem: "Any (web browser)",
    browserRequirements: "Requires JavaScript",
    softwareVersion: site.version,
    inLanguage: language,
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    license: `${site.repository}/blob/HEAD/LICENSE.md`,
    codeRepository: site.repository,
    author: { "@id": `${site.origin}/#author` },
    image: absolute(site, OG_IMAGE),
    featureList: copy.features,
  };
}

export function renderHead(site: SiteInfo, page: PageSpec): string {
  const canonical = absolute(site, page.path);
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const image = absolute(site, OG_IMAGE);
  const english = page.alternates.find(
    (alternate) => alternate.language === "en",
  );
  const locales = SEO_LANGUAGES.filter((language) => language !== page.language)
    .filter((language) =>
      page.alternates.some((alternate) => alternate.language === language),
    )
    .map(
      (language) =>
        `<meta property="og:locale:alternate" content="${SEO_COPY[language].ogLocale}" />`,
    );

  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="author" content="${escapeHtml(site.author.name)}" />`,
    `<meta name="robots" content="${ROBOTS}" />`,
    `<link rel="canonical" href="${canonical}" />`,
    ...page.alternates.map(
      (alternate) =>
        `<link rel="alternate" hreflang="${alternate.language}" href="${absolute(site, alternate.path)}" />`,
    ),
    ...(english === undefined
      ? []
      : [
          `<link rel="alternate" hreflang="x-default" href="${absolute(site, english.path)}" />`,
        ]),
    `<link rel="alternate" type="text/markdown" href="/llms.txt" title="Rhumb for LLMs" />`,
    `<meta property="og:type" content="${page.type}" />`,
    `<meta property="og:site_name" content="${site.name}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:locale" content="${SEO_COPY[page.language].ogLocale}" />`,
    ...locales,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:type" content="image/png" />`,
    `<meta property="og:image:alt" content="${title}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="twitter:image:alt" content="${title}" />`,
    `<script type="application/ld+json">${jsonForScript({ "@context": "https://schema.org", "@graph": [...siteGraph(site), page.structured] })}</script>`,
  ].join("\n    ");
}

export function renderNoscript(
  site: SiteInfo,
  language: SeoLanguage,
  heading: string,
  lead: string,
  content: string,
): string {
  const others = SEO_LANGUAGES.filter((other) => other !== language)
    .map(
      (other) =>
        `<a href="${SEO_COPY[other].path}" hreflang="${other}" lang="${other}">${escapeHtml(SEO_COPY[other].heading)}</a>`,
    )
    .join(" · ");

  return `<noscript><main><h1>${escapeHtml(heading)}</h1><p>${escapeHtml(lead)}</p>${content}<p><a href="${language === "en" ? "" : `/${language}`}/docs/">${escapeHtml(SEO_COPY[language].docsLabel)}</a> · <a href="${site.repository}">GitHub</a> · ${others}</p><p><strong>${escapeHtml(SEO_COPY[language].noscript)}</strong></p></main></noscript>`;
}

export function featureList(language: SeoLanguage): string {
  const copy = SEO_COPY[language];

  return `<h2>${escapeHtml(copy.featuresHeading)}</h2><ul>${copy.features.map((feature) => `<li>${escapeHtml(feature)}</li>`).join("")}</ul>`;
}
