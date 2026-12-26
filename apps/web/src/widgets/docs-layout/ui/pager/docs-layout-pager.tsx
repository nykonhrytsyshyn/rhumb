import type { JSX } from "react";

import { DocsLayoutPagerCell } from "./docs-layout-pager-cell";
import type { DocsPagerEntry } from "./docs-pager-entry";

export interface DocsLayoutPagerProps {
  readonly previous: DocsPagerEntry | undefined;
  readonly next: DocsPagerEntry | undefined;
  readonly previousLabel: string;
  readonly nextLabel: string;
}

export function DocsLayoutPager({
  previous,
  next,
  previousLabel,
  nextLabel,
}: DocsLayoutPagerProps): JSX.Element {
  return (
    <nav className="mt-16 grid sm:grid-cols-2 sm:divide-x">
      <DocsLayoutPagerCell
        entry={previous}
        label={previousLabel}
        direction="previous"
      />
      <DocsLayoutPagerCell entry={next} label={nextLabel} direction="next" />
    </nav>
  );
}
