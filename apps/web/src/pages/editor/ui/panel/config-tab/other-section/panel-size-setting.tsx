import type { JSX } from "react";

import { useT } from "@shared/i18n";
import { Button } from "@shared/ui/button";
import { SettingRow } from "@shared/ui/setting-row";

export interface PanelSizeSettingProps {
  readonly onEdit: () => void;
}

export function PanelSizeSetting({
  onEdit,
}: PanelSizeSettingProps): JSX.Element {
  const t = useT();

  return (
    <SettingRow
      title={t("editor.config.other.panelSize")}
      description={t("editor.config.other.panelSizeHint")}
    >
      <Button variant="outline" size="sm" onClick={onEdit}>
        {t("editor.config.other.panelSizeAction")}
      </Button>
    </SettingRow>
  );
}
