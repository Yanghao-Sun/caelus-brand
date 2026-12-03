import type { CSSProperties, ReactNode, RefObject, SVGProps, ButtonHTMLAttributes } from "react";

export interface CaelusWordmarkProps extends Omit<SVGProps<SVGSVGElement>, "height"> {
  height?: number;
  label?: string;
}
export function CaelusWordmark(props: CaelusWordmarkProps): JSX.Element;

export interface CaelusSwitchProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  checked?: boolean;
  disabled?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
}
export function CaelusSwitch(props: CaelusSwitchProps): JSX.Element;

export interface CaelusSliderProps {
  id?: string;
  label?: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  variant?: "range" | "scrubber";
  active?: boolean;
  disabled?: boolean;
  formatValue?: (value: number) => string;
  onChange?: (value: number) => void;
  onChangeCommitted?: (value: number) => void;
  className?: string;
}
export function CaelusSlider(props: CaelusSliderProps): JSX.Element;

export type CaelusStatusTone = "local" | "hardware_live" | "cloud" | "warn" | "danger" | "offline";
export interface CaelusStatusPillProps {
  tone?: CaelusStatusTone;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}
export function CaelusStatusPill(props: CaelusStatusPillProps): JSX.Element;

export interface CaelusDrawerProps {
  open?: boolean;
  onClose?: () => void;
  title?: string;
  subtitle?: string;
  side?: "right" | "bottom";
  contained?: boolean;
  initialFocusRef?: RefObject<HTMLElement | null>;
  className?: string;
  children?: ReactNode;
}
export function CaelusDrawer(props: CaelusDrawerProps): JSX.Element | null;

export interface CaelusModalProps {
  open?: boolean;
  onClose?: () => void;
  title?: string;
  subtitle?: string;
  initialFocusRef?: RefObject<HTMLElement | null>;
  contained?: boolean;
  children?: ReactNode;
}
export function CaelusModal(props: CaelusModalProps): JSX.Element | null;

export interface CaelusToastProps {
  message?: string | null;
  position?: "bottom-right" | "top-center";
  contained?: boolean;
}
export function CaelusToast(props: CaelusToastProps): JSX.Element | null;
