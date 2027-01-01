import type { JSX } from "react";

import { IconAlertTriangle } from "@tabler/icons-react";

import type { StandardProfile } from "@rhumb/profiles";

import { useT } from "@shared/i18n";

import { useSeen } from "../../lib/use-seen";
import { useThumbnail } from "../../model/diagram/use-thumbnail";

export interface DiagramThumbnailProps {
  readonly source: string;
  readonly profile: StandardProfile | undefined;
}

export function DiagramThumbnail({
  source,
  profile,
}: DiagramThumbnailProps): JSX.Element {
  const t = useT();
  const [ref, seen] = useSeen();
  const { svg, error } = useThumbnail(source, profile, seen);

  if (svg === null) {
    return (
      <div
        ref={ref}
        className="flex size-full items-center justify-center p-4 text-center text-xs text-muted-foreground"
      >
        {error === null ? null : (
          <span className="flex items-center gap-1">
            <IconAlertTriangle className="size-4" />
            {t("editor.library.previewFailed")}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className="size-full p-4 text-foreground [content-visibility:auto] [&>svg]:size-full"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
