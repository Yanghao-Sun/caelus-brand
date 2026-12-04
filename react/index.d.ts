import type { CSSProperties, ReactNode, RefObject, SVGProps, ButtonHTMLAttributes } from "react";

export type CaelusThemeMode = "light" | "dark" | "auto";
export type CaelusResolvedTheme = "light" | "dark";
export type CaelusLightTone = "warm" | "soft" | "day" | "curtain";

export interface UseCaelusThemeOptions {
  defaultMode?: CaelusThemeMode;
  storageKey?: string | null;
  targetRef?: RefObject<HTMLElement | null> | null;
  syncDocument?: boolean;
}
export interface UseCaelusThemeResult {
  mode: CaelusThemeMode;
  resolvedTheme: CaelusResolvedTheme;
  theme: CaelusResolvedTheme;
  setMode: (next: CaelusThemeMode) => void;
  setTheme: (next: CaelusThemeMode) => void;
  toggleTheme: () => void;
}
export function useCaelusTheme(options?: UseCaelusThemeOptions | CaelusThemeMode): UseCaelusThemeResult;

export interface CaelusThemeToggleProps {
  theme?: CaelusResolvedTheme;
  mode?: CaelusThemeMode;
  onToggle?: () => void;
  onChange?: (next: CaelusResolvedTheme) => void;
  onModeChange?: (next: CaelusThemeMode) => void;
  variant?: "icon" | "pill" | "segmented";
  className?: string;
  style?: CSSProperties;
}
export function CaelusThemeToggle(props: CaelusThemeToggleProps): JSX.Element;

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
  tone?: CaelusLightTone;
  active?: boolean;
  disabled?: boolean;
  formatValue?: (value: number) => string;
  onChange?: (value: number) => void;
  onChangeCommitted?: (value: number) => void;
  className?: string;
}
export function CaelusSlider(props: CaelusSliderProps): JSX.Element;

export interface CaelusRotaryDialProps {
  value: number;
  min?: number;
  max?: number;
  step?: number;
  coarseStep?: number;
  active?: boolean;
  disabled?: boolean;
  tone?: CaelusLightTone;
  label?: string;
  sublabel?: string;
  unit?: string;
  onChange?: (value: number) => void;
  onChangeCommitted?: (value: number) => void;
  className?: string;
}
export function CaelusRotaryDial(props: CaelusRotaryDialProps): JSX.Element;

export type CaelusStatusTone = "local" | "hardware_live" | "cloud" | "warn" | "danger" | "offline";
export interface CaelusStatusPillProps {
  tone?: CaelusStatusTone;
  label?: ReactNode;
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
  closeButtonProps?: ButtonHTMLAttributes<HTMLButtonElement> & { [key: `data-${string}`]: string | undefined };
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
