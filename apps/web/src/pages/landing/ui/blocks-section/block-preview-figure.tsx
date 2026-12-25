import type { CSSProperties, JSX } from "react";

import type { BlockPreview } from "@shared/config/docs-rows";

/** Maximum inner bounds for a block preview inside its card, in px. */
const MAX_WIDTH = 108;
const MAX_HEIGHT = 96;

export interface BlockPreviewFigureProps {
  readonly preview: BlockPreview;
}

export function BlockPreviewFigure({
  preview,
}: BlockPreviewFigureProps): JSX.Element {
  const scale = Math.min(
    1,
    MAX_WIDTH / preview.width,
    MAX_HEIGHT / preview.height,
  );

  const style: CSSProperties = {
    width: Math.round(preview.width * scale),
    height: Math.round(preview.height * scale),
  };

  return (
    <div className="flex w-36 shrink-0 items-center justify-center overflow-hidden border-l bg-drafting-grid p-4 text-foreground">
      <div
        aria-hidden="true"
        style={style}
        className="[&>svg]:size-full"
        dangerouslySetInnerHTML={{ __html: preview.svg }}
      />
    </div>
  );
}
