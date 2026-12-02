import type { JSX } from "react";

import { useRouter, useRouterState } from "@tanstack/react-router";

import {
  LANGUAGE_OPTIONS,
  type Language,
  isLanguage,
  useI18n,
  withLanguagePrefix,
} from "@shared/i18n";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@shared/ui/select";

export interface LanguageSwitcherProps {
  readonly onChange?: (language: Language) => void;
}

export function LanguageSwitcher({
  onChange,
}: LanguageSwitcherProps): JSX.Element {
  const { t, language, setLanguage } = useI18n();
  const router = useRouter();
  const unknownPage = useRouterState({
    select: (state) =>
      state.matches.some((match) => match.status === "notFound"),
  });

  return (
    <Select
      value={language}
      onValueChange={(value) => {
        if (typeof value === "string" && isLanguage(value)) {
          onChange?.(value);
          setLanguage(value);

          if (!unknownPage) {
            const { pathname } = window.location;

            void router.navigate({
              href: `${withLanguagePrefix(pathname, value)}${window.location.search}${window.location.hash}`,
              replace: true,
            });
          }
        }
      }}
    >
      <SelectTrigger
        className="min-w-28 rounded-full bg-background"
        aria-label={t("common.language.label")}
      >
        <SelectValue>
          {(value: string) =>
            LANGUAGE_OPTIONS.find((option) => option.code === value)?.label ??
            value
          }
        </SelectValue>
      </SelectTrigger>

      <SelectContent alignItemWithTrigger={false}>
        <SelectGroup>
          <SelectLabel>{t("common.language.heading")}</SelectLabel>

          {LANGUAGE_OPTIONS.map((option) => (
            <SelectItem
              key={option.code}
              value={option.code}
              className="cursor-pointer"
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
