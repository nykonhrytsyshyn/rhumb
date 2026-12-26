import type { JSX } from "react";

import { ExportDialogBody } from "./body";
import { ExportDialogChoice } from "./choice";
import { ExportDialogColor } from "./color";
import { ExportDialogFooter } from "./footer";
import { ExportDialogName } from "./name";
import { ExportDialogPresets } from "./presets";
import { ExportDialogPreview } from "./preview";
import { ExportDialogSection } from "./section";
import { ExportDialogSettings } from "./settings";
import { ExportDialogShell, type ExportDialogShellProps } from "./shell";
import { ExportDialogSlider } from "./slider";
import { ExportDialogSwitch } from "./switch";

interface ExportDialogComponent {
  (props: ExportDialogShellProps): JSX.Element;
  Body: typeof ExportDialogBody;
  Preview: typeof ExportDialogPreview;
  Settings: typeof ExportDialogSettings;
  Section: typeof ExportDialogSection;
  Presets: typeof ExportDialogPresets;
  Choice: typeof ExportDialogChoice;
  Slider: typeof ExportDialogSlider;
  Color: typeof ExportDialogColor;
  Switch: typeof ExportDialogSwitch;
  Name: typeof ExportDialogName;
  Footer: typeof ExportDialogFooter;
}

export const ExportDialog: ExportDialogComponent = Object.assign(
  ExportDialogShell,
  {
    Body: ExportDialogBody,
    Preview: ExportDialogPreview,
    Settings: ExportDialogSettings,
    Section: ExportDialogSection,
    Presets: ExportDialogPresets,
    Choice: ExportDialogChoice,
    Slider: ExportDialogSlider,
    Color: ExportDialogColor,
    Switch: ExportDialogSwitch,
    Name: ExportDialogName,
    Footer: ExportDialogFooter,
  },
);
