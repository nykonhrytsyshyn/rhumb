import type { JSX } from "react";

import { useT } from "@shared/i18n";

import { LANDING_SECTIONS } from "../../config/sections";
import { useScrollToSection } from "../../model/use-scroll-to-section";

export function HeroSectionNav(): JSX.Element {
  const t = useT();
  const scrollToSection = useScrollToSection();

  return (
    <nav aria-label="Sections">
      <ul className="flex flex-col items-start text-xs leading-5 uppercase">
        {LANDING_SECTIONS.slice(1).map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              onClick={(event) => {
                scrollToSection(event, section.id);
              }}
              className="text-foreground/70 hover:text-foreground"
            >
              {t(section.label)}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
