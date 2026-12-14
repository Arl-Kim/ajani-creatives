import type { ComponentType } from "react";
import type { ServiceIconId } from "@/types/content";
import { IconBase, type IconProps } from "./IconBase";

function MegaphoneIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m3 11 18-5v12L3 14v-3z" />
      <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
    </IconBase>
  );
}

function PrinterIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
      <path d="M6 9V2h12v7" />
      <rect x="6" y="14" width="12" height="8" rx="1" />
    </IconBase>
  );
}

function SmartphoneIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
      <path d="M12 18h.01" />
    </IconBase>
  );
}

function MonitorIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <line x1="8" x2="16" y1="21" y2="21" />
      <line x1="12" x2="12" y1="17" y2="21" />
    </IconBase>
  );
}

/** One icon per service id; the Record type fails the build if one is missing. */
export const serviceIcons: Record<ServiceIconId, ComponentType<IconProps>> = {
  megaphone: MegaphoneIcon,
  printer: PrinterIcon,
  smartphone: SmartphoneIcon,
  monitor: MonitorIcon,
};
