import { useEffect } from "react";

import { useI18n, useRouteLanguage } from "@shared/i18n";

export function useSyncLanguage(): void {
  const { language, setLanguage } = useI18n();
  const wanted = useRouteLanguage();

  useEffect(() => {
    if (wanted !== language) {
      setLanguage(wanted);
    }
  }, [wanted, language, setLanguage]);
}
