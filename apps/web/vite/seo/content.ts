import enSeo from "../../locales/en/seo.json" with { type: "json" };
import en from "../../locales/en/site.json" with { type: "json" };
import ukSeo from "../../locales/uk/seo.json" with { type: "json" };
import uk from "../../locales/uk/site.json" with { type: "json" };

export type SeoLanguage = "en" | "uk";

export const SITE_TEXT = { en, uk } as const;

export interface SeoCopy {
  readonly language: SeoLanguage;
  readonly ogLocale: string;
  readonly path: string;
  readonly title: string;
  readonly description: string;
  readonly heading: string;
  readonly lead: string;
  readonly featuresHeading: string;
  readonly features: readonly string[];
  readonly docsLabel: string;
  readonly sourceLabel: string;
  readonly noscript: string;
}

export const SEO_COPY: Readonly<Record<SeoLanguage, SeoCopy>> = {
  en: {
    ...enSeo,
    language: "en",
    ogLocale: "en_US",
    path: "/",
    title: en.meta.editorTitle,
    description: en.meta.editorDescription,
  },
  uk: {
    ...ukSeo,
    language: "uk",
    ogLocale: "uk_UA",
    path: "/uk/",
    title: uk.meta.editorTitle,
    description: uk.meta.editorDescription,
  },
};

export const SEO_LANGUAGES: readonly SeoLanguage[] = ["en", "uk"];
