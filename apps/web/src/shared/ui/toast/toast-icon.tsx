import type { JSX } from "react";

import {
  IconAlertOctagon,
  IconAlertTriangle,
  IconCircleCheck,
  IconInfoCircle,
} from "@tabler/icons-react";

const ICONS: Readonly<Record<string, JSX.Element>> = {
  success: <IconCircleCheck />,
  info: <IconInfoCircle />,
  warning: <IconAlertTriangle />,
  error: <IconAlertOctagon className="text-destructive" />,
};

export interface ToastIconProps {
  readonly type: string | undefined;
}

export function ToastIcon({ type }: ToastIconProps): JSX.Element | null {
  const icon = type === undefined ? undefined : ICONS[type];

  return icon === undefined ? null : (
    <span
      data-slot="toast-icon"
      aria-hidden="true"
      className="shrink-0 [&_svg]:pointer-events-none [&_svg]:size-5"
    >
      {icon}
    </span>
  );
}
