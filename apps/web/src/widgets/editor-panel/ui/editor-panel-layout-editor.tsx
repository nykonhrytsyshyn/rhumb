import type { JSX } from "react";

import { useT } from "@shared/i18n";
import { EditOverlay, type EditOverlayProps } from "@shared/ui/edit-overlay";
import { ResizeHandle } from "@shared/ui/resize-handle";
import { SplitBackdrop } from "@shared/ui/split-backdrop";

import {
  MOBILE_DEFAULT,
  MOBILE_LIMITS,
  desktopLimits,
  layoutStore,
  panelWidth,
  useLayoutEditor,
} from "../model";

export interface EditorPanelLayoutEditorProps {
  readonly placement?: EditOverlayProps["placement"];
}

export function EditorPanelLayoutEditor({
  placement,
}: EditorPanelLayoutEditorProps): JSX.Element {
  const t = useT();
  const { editing, size } = useLayoutEditor();
  const { change, cancel, save } = layoutStore;

  function content(): JSX.Element {
    const width = panelWidth(size.desktop);
    const { min, max, initial } = desktopLimits(
      window.innerWidth,
      parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
    );
    const height = size.mobile ?? MOBILE_DEFAULT;

    return (
      <>
        <SplitBackdrop axis="x" size={width} className="max-md:hidden" />
        <SplitBackdrop
          axis="y"
          size={`${String(height)}%`}
          className="md:hidden"
        />

        <ResizeHandle
          axis="x"
          label={t("common.panel.resize")}
          value={Math.min(max, Math.max(min, size.desktop ?? initial))}
          min={min}
          max={max}
          onValueChange={(desktop) => {
            change({ ...size, desktop });
          }}
          className="max-md:hidden"
          style={{ left: width }}
        />
        <ResizeHandle
          axis="y"
          label={t("common.panel.resize")}
          value={height}
          {...MOBILE_LIMITS}
          onValueChange={(mobile) => {
            change({ ...size, mobile });
          }}
          className="md:hidden"
          style={{ bottom: `${String(height)}%` }}
        />
      </>
    );
  }

  const axis =
    editing && window.matchMedia("(min-width: 768px)").matches
      ? "desktop"
      : "mobile";

  return (
    <EditOverlay
      open={editing}
      title={t("common.panel.editTitle")}
      cancelLabel={t("common.panel.cancel")}
      saveLabel={t("common.panel.save")}
      resetLabel={t("common.panel.reset")}
      resetDisabled={size[axis] === null}
      onCancel={cancel}
      onSave={save}
      onReset={() => {
        change({ ...size, [axis]: null });
      }}
      placement={placement}
    >
      {editing && content()}
    </EditOverlay>
  );
}
