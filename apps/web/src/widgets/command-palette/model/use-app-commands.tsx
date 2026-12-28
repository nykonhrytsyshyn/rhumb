import {
  IconBook,
  IconBrandGithub,
  IconDeviceDesktop,
  IconFolderOpen,
  IconInfoCircle,
  IconLanguage,
  IconMoon,
  IconPencil,
  IconSun,
} from "@tabler/icons-react";
import { useRouter } from "@tanstack/react-router";
import { isTauri } from "@tauri-apps/api/core";

import { useChangeLanguage } from "@features/i18n";
import { useTheme } from "@features/theme";

import { SITE } from "@shared/config/site";
import {
  LANGUAGE_OPTIONS,
  type Language,
  stripLanguagePrefix,
  useI18n,
  useLocalizedPath,
} from "@shared/i18n";
import type { PaletteGroup } from "@shared/lib/command-palette";
import { hasCustomTitleBar } from "@shared/lib/custom-title-bar";
import { openExternal } from "@shared/lib/open-external";
import { openSavesFolder } from "@shared/lib/saves-folder";

const THEMES = [
  ["light", <IconSun key="light" />],
  ["dark", <IconMoon key="dark" />],
  ["system", <IconDeviceDesktop key="system" />],
] as const;

const PAGES = [
  ["/", "editor", <IconPencil key="editor" />],
  ["/docs", "docs", <IconBook key="docs" />],
  ["/about", "about", <IconInfoCircle key="about" />],
] as const;

export function useAppCommands(
  onLanguage: (language: Language) => void,
): readonly PaletteGroup[] {
  const { t, language } = useI18n();
  const { theme, setTheme } = useTheme();
  const changeLanguage = useChangeLanguage(onLanguage);
  const router = useRouter();
  const localize = useLocalizedPath();
  const path = stripLanguagePrefix(window.location.pathname);
  const folder =
    hasCustomTitleBar() ||
    (isTauri() && navigator.userAgent.includes("Macintosh"));

  return [
    {
      heading: t("common.palette.navigation"),
      commands: [
        ...PAGES.map(([to, name, icon]) => ({
          id: name,
          label: t(`common.palette.${name}`),
          icon,
          checked: to === "/" ? path === "/" : path.startsWith(to),
          run: () => void router.navigate({ to: localize(to) }),
        })),
        {
          id: "repository",
          label: t("common.source.open"),
          icon: <IconBrandGithub />,
          run: () => {
            openExternal(SITE.repositoryUrl);
          },
        },
        ...(folder
          ? [
              {
                id: "saves-folder",
                label: t("common.toast.savesFolder"),
                icon: <IconFolderOpen />,
                run: () => void openSavesFolder(),
              },
            ]
          : []),
      ],
    },
    {
      heading: t("common.palette.app"),
      commands: [
        ...THEMES.map(([mode, icon]) => ({
          id: `theme-${mode}`,
          label: `${t("common.theme.toggle")}: ${t(`common.theme.mode.${mode}`)}`,
          icon,
          checked: theme === mode,
          run: () => {
            setTheme(mode);
          },
        })),
        ...LANGUAGE_OPTIONS.map((option) => ({
          id: `language-${option.code}`,
          label: `${t("common.language.label")}: ${option.label}`,
          icon: <IconLanguage />,
          checked: language === option.code,
          run: () => {
            changeLanguage(option.code);
          },
        })),
      ],
    },
  ];
}
