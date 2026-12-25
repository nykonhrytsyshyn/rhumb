import type { JSX } from "react";

import { LandingSection } from "@widgets/landing-section";

import { useT } from "@shared/i18n";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@shared/ui/tabs";

import { sectionNumber } from "../../config/sections";

const TABS = ["code", "config", "library", "docs"] as const;

export function EditorSection(): JSX.Element {
  const t = useT();

  return (
    <LandingSection id="editor">
      <LandingSection.Header
        number={sectionNumber("editor")}
        label={t("site.editor.label")}
        meta={t("site.editor.meta")}
      />

      <div className="grid lg:grid-cols-[1.45fr_1fr]">
        <Tabs
          defaultValue="code"
          className="order-2 flex flex-col gap-0 max-lg:border-t lg:order-1 lg:border-r"
        >
          <TabsList className="h-auto w-full divide-x divide-border rounded-none border-b bg-transparent p-0">
            {TABS.map((tab) => (
              <TabsTrigger
                key={tab}
                value={tab}
                className="h-11 flex-1 rounded-none font-mono text-[11px] tracking-[0.14em] uppercase shadow-none"
              >
                {t(`site.editor.tabs.${tab}`)}
              </TabsTrigger>
            ))}
          </TabsList>

          {TABS.map((tab) => (
            <TabsContent
              key={tab}
              value={tab}
              className="mt-0 flex flex-1 flex-col"
            >
              <div className="flex flex-1 items-center">
                <img
                  src={`/assets/screenshots/desktop-${tab}-tab.webp`}
                  alt={t(`site.editor.alt.${tab}`)}
                  width={1920}
                  height={1080}
                  loading="lazy"
                  className="h-auto w-full"
                />
              </div>
              <p className="border-t px-6 py-4 text-sm text-muted-foreground md:px-8">
                {t(`site.editor.captions.${tab}`)}
              </p>
            </TabsContent>
          ))}
        </Tabs>

        <div className="order-1 flex items-center lg:order-2">
          <LandingSection.Title
            title={t("site.editor.title")}
            accent={t("site.editor.accent")}
            text={t("site.editor.text")}
          />
        </div>
      </div>
    </LandingSection>
  );
}
