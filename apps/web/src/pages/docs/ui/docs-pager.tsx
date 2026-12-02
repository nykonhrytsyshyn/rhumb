import type { JSX } from "react";

import { useT } from "@shared/i18n";

import type { DocEntry } from "../lib/doc-entry";
import { PagerCell } from "./docs-pager-cell";

export interface DocsPagerProps {
  readonly previous: DocEntry | undefined;
  readonly next: DocEntry | undefined;
}

export function DocsPager({ previous, next }: DocsPagerProps): JSX.Element {
  const t = useT();

  return (
    <nav className="mt-16 grid sm:grid-cols-2 sm:divide-x">
      <PagerCell
        entry={previous}
        label={t("site.docs.previous")}
        direction="previous"
      />
      <PagerCell entry={next} label={t("site.docs.next")} direction="next" />
    </nav>
  );
}
