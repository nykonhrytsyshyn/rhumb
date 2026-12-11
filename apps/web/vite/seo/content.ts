import en from "../../src/shared/i18n/locales/en/site.json" with { type: "json" };
import uk from "../../src/shared/i18n/locales/uk/site.json" with { type: "json" };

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
  readonly noscript: string;
}

export const SEO_COPY: Readonly<Record<SeoLanguage, SeoCopy>> = {
  en: {
    language: "en",
    ogLocale: "en_US",
    path: "/",
    title: en.meta.editorTitle,
    description: en.meta.editorDescription,
    heading: "Rhumb: flowcharts by standard, drawn from text",
    lead: "Rhumb is a free, open-source online editor that turns Mermaid-like text into flowcharts and block diagrams drawn the way GOST 19.701-90 (ESPD) and ISO 5807 require.",
    featuresHeading: "What it does",
    features: [
      "Every block of the standard: process, decision, input/output, preparation, predefined process, connector, document, storages, manual input, loop limits, parallel actions, transfer of control and comments.",
      "Lines enter and leave blocks on the sides the standard asks for, with hops where lines cross.",
      "Standards are editable profiles: copy GOST 19.701-90 or ISO 5807, change sizes, lines and fonts, import and export them as JSON.",
      "Export SVG, PNG, JPEG or WebP with your colours, background and scale, or copy the picture to the clipboard.",
      "A library of saved diagrams in your browser, with a before-and-after comparison when you update one. No account needed.",
      "Works offline as an installable app, with light and dark themes, in English and Ukrainian.",
      "Ready-made skills and prompts that teach AI assistants to write diagrams in Rhumb syntax.",
    ],
    docsLabel: "Syntax guide",
    noscript: "Rhumb needs JavaScript to draw diagrams.",
  },
  uk: {
    language: "uk",
    ogLocale: "uk_UA",
    path: "/uk/",
    title: uk.meta.editorTitle,
    description: uk.meta.editorDescription,
    heading: "Rhumb: блок-схеми за стандартом із тексту",
    lead: "Rhumb: безкоштовний редактор із відкритим кодом, який перетворює Mermaid-подібний текст на блок-схеми та схеми алгоритмів за ГОСТ 19.701-90 (ЕСПД) і ISO 5807.",
    featuresHeading: "Що вміє",
    features: [
      "Усі блоки стандарту: процес, рішення, введення/виведення, підготовка, визначений процес, з'єднувач, документ, сховища, ручне введення, межі циклу, паралельні дії, передача керування та коментарі.",
      "Лінії входять у блоки та виходять із них з тих боків, яких вимагає стандарт, а на перетинах роблять дужки.",
      "Стандарти це профілі, які можна редагувати: скопіюйте ГОСТ 19.701-90 або ISO 5807, змініть розміри, лінії та шрифти, імпортуйте й експортуйте у JSON.",
      "Експорт у SVG, PNG, JPEG або WebP зі своїми кольорами, тлом і масштабом, або копіювання зображення в буфер обміну.",
      "Бібліотека збережених схем у браузері з порівнянням «до і після» під час оновлення. Обліковий запис не потрібен.",
      "Працює офлайн як застосунок, зі світлою та темною темами, англійською та українською.",
      "Готові навички та промпти, що вчать ШІ-асистентів писати схеми синтаксисом Rhumb.",
    ],
    docsLabel: "Довідка із синтаксису (English)",
    noscript: "Для побудови схем Rhumb потрібен JavaScript.",
  },
};

export const SEO_LANGUAGES: readonly SeoLanguage[] = ["en", "uk"];
