import { useEffect } from "react";

import { useI18n } from "@shared/i18n";

import { useRouteLanguage } from "./use-route-language";

export function useSyncLanguage(): void {
  const { language, setLanguage } = useI18n();
  const wanted = useRouteLanguage();

  useEffect(() => {
    if (wanted !== language) {
      setLanguage(wanted);
    }
  }, [wanted, language, setLanguage]);
}
