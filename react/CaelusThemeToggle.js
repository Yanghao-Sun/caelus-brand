"use client";
import React, { useCallback, useEffect, useState } from "react";

/**
 * One-button exchange-ready Light (Circadian Liquid Glass) <-> Dark (Nocturnal Velvet) theme hook.
 * Mutates `data-caelus-theme="light" | "dark"` on `targetRef.current` (or `document.documentElement`)
 * for instant <1ms CSS token swaps with zero React subtree remount or layout shift.
 */
export function useCaelusTheme(options = {}) {
  const normalized = typeof options === "string" ? { defaultMode: options } : options || {};
  const {
    defaultMode = "light",
    storageKey = "caelus-theme-mode",
    targetRef = null,
    syncDocument = true,
  } = normalized;
  const [mode, setModeState] = useState(() => {
    if (typeof window === "undefined") return defaultMode;
    try {
      const saved = storageKey ? window.localStorage.getItem(storageKey) : null;
      if (saved === "light" || saved === "dark" || saved === "auto") return saved;
    } catch {
      // ignore storage failures in private/file preview contexts
    }
    return defaultMode;
  });

  const [systemDark, setSystemDark] = useState(() =>
    typeof window !== "undefined" && window.matchMedia
      ? window.matchMedia("(prefers-color-scheme: dark)").matches
      : false
  );

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e) => setSystemDark(e.matches);
    setSystemDark(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  const resolvedTheme = mode === "auto" ? (systemDark ? "dark" : "light") : mode;

  useEffect(() => {
    if (typeof document === "undefined") return;
    const el = targetRef?.current || (syncDocument ? document.documentElement : null);
    if (el) {
      el.setAttribute("data-caelus-theme", resolvedTheme);
    }
  }, [resolvedTheme, targetRef, syncDocument]);

  const setMode = useCallback(
    (next) => {
      if (next !== "light" && next !== "dark" && next !== "auto") return;
      setModeState(next);
      try {
        if (storageKey) window.localStorage.setItem(storageKey, next);
      } catch {
        // ignore
      }
    },
    [storageKey]
  );

  const toggleTheme = useCallback(() => {
    setMode(resolvedTheme === "dark" ? "light" : "dark");
  }, [resolvedTheme, setMode]);

  return { mode, resolvedTheme, theme: resolvedTheme, setMode, setTheme: setMode, toggleTheme };
}

function SunGlyph() {
  return React.createElement(
    "svg",
    {
      width: 17,
      height: 17,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.5,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
    },
    React.createElement("circle", { cx: 12, cy: 12, r: 4 }),
    React.createElement("path", {
      d: "M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41",
    })
  );
}

function MoonGlyph() {
  return React.createElement(
    "svg",
    {
      width: 17,
      height: 17,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.5,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
    },
    React.createElement("path", {
      d: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z",
    })
  );
}

/**
 * Exchange-ready Light (Circadian Liquid Glass) <-> Dark (Nocturnal Velvet) switcher.
 * - variant="icon":      44x44px one-button Sun/Moon circle for mobile/desktop headers
 * - variant="pill":      Compact labeled one-button pill (`Light` / `Dark`)
 * - variant="segmented": 3-way `Light · Auto · Dark` rocker for Settings / Hub screens
 */
export function CaelusThemeToggle({
  theme = "light",
  mode,
  onToggle,
  onChange,
  onModeChange,
  variant = "icon",
  className = "",
  style,
}) {
  const isDark = theme === "dark";
  const handleToggle = () => {
    if (onToggle) onToggle();
    else if (onChange) onChange(isDark ? "light" : "dark");
    else if (onModeChange) onModeChange(isDark ? "light" : "dark");
  };

  if (variant === "segmented") {
    const activeMode = mode || theme;
    const options = [
      { id: "light", label: "Light" },
      { id: "auto", label: "Auto" },
      { id: "dark", label: "Dark" },
    ];
    return React.createElement(
      "div",
      {
        role: "group",
        "aria-label": "Appearance theme",
        className: className,
        style: {
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          gap: "4px",
          padding: "4px",
          borderRadius: "999px",
          background: "var(--caelus-glass-bg-muted, var(--caelus-stone))",
          border: "1px solid var(--caelus-glass-border, var(--caelus-border-subtle))",
          ...style,
        },
      },
      options.map((opt) => {
        const active = activeMode === opt.id;
        return React.createElement(
          "button",
          {
            key: opt.id,
            type: "button",
            "aria-pressed": active,
            onClick: () => {
              if (onModeChange) onModeChange(opt.id);
              else if (onToggle && opt.id !== theme) onToggle();
            },
            className: "caelus-press",
            style: {
              minHeight: "44px",
              padding: "0 12px",
              borderRadius: "999px",
              border: 0,
              cursor: "pointer",
              fontSize: "0.8125rem",
              fontWeight: 500,
              fontFamily: "var(--caelus-font-sans)",
              background: active ? "var(--caelus-btn-primary-bg)" : "transparent",
              color: active ? "var(--caelus-btn-primary-ink)" : "var(--caelus-ink-2)",
            },
          },
          opt.label
        );
      })
    );
  }

  const isPill = variant === "pill";
  return React.createElement(
    "button",
    {
      type: "button",
      onClick: handleToggle,
      "data-caelus-theme-toggle": "",
      "aria-pressed": isDark,
      "aria-label": isDark ? "Switch to Light theme" : "Switch to Dark theme",
      title: isDark ? "Switch to Light theme" : "Switch to Dark theme",
      className: `caelus-press ${isPill ? "caelus-theme-pill" : ""} ${className}`.replace(/\s+/g, " ").trim(),
      style: {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: isPill ? "6px" : "0",
        minWidth: "44px",
        minHeight: "44px",
        padding: isPill ? "0 14px" : "0",
        borderRadius: "999px",
        border: "1px solid var(--caelus-glass-border-strong, var(--caelus-border))",
        background: "var(--caelus-glass-bg-strong, var(--caelus-surface))",
        color: "var(--caelus-ink)",
        boxShadow: "inset 0 1px 0 var(--caelus-glass-specular, transparent)",
        cursor: "pointer",
        fontSize: "0.8125rem",
        fontWeight: 500,
        fontFamily: "var(--caelus-font-sans)",
        flexShrink: 0,
        ...style,
      },
    },
    isDark ? React.createElement(SunGlyph) : React.createElement(MoonGlyph),
    isPill && React.createElement("span", { className: "caelus-theme-pill-label" }, isDark ? "Light" : "Dark")
  );
}
