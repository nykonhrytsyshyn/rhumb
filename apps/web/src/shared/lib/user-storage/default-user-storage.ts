import { getErrorMessage } from "@shared/lib/get-error-message";
import { notify } from "@shared/ui/toast";

import { UserStorage } from "./user-storage";

export const userStorage = new UserStorage(
  () => window.localStorage,
  (error) => {
    notify("error", "common.toast.fileFailed", {
      description: getErrorMessage(error),
    });
  },
);
