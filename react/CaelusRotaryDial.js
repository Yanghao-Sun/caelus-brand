"use client";
import React, { useRef } from "react";

const TONE_MAP = {
  warm: {
    arc: "var(--caelus-dial-arc-warm)",
    halo: "var(--caelus-dial-halo-warm)",
    fill: "var(--caelus-rail-fill-warm)",
  },
  soft: {
    arc: "var(--caelus-dial-arc-soft)",
    halo: "var(--caelus-dial-halo-soft)",
    fill: "var(--caelus-rail-fill-soft)",
  },
  day: {
    arc: "var(--caelus-dial-arc-day)",
    halo: "var(--caelus-dial-halo-day)",
    fill: "var(--caelus-rail-fill-day)",
  },
  curtain: {
    arc: "var(--caelus-dial-arc-curtain)",
    halo: "var(--caelus-dial-halo-curtain)",
    fill: "var(--caelus-rail-fill-curtain)",
  },
};

/**
 * Signature 270-degree Interactive Rotary Luminance / Curtain Dial (zero dependencies).
 * Works seamlessly across both Light (Circadian Liquid Glass) and Dark (Nocturnal Velvet) themes,
 * with pointer drag, +/- 10% tactile step buttons, and a synced accessible range slider.
 */
export function CaelusRotaryDial({
  value = 0,
  min = 0,
  max = 100,
  step = 1,
  active = true,
  disabled = false,
  tone = "warm",
  label = "Brightness",
  sublabel,
  unit = "%",
  onChange,
  onChangeCommitted,
  className = "",
}) {
  const dialRef = useRef(null);
  const draggingRef = useRef(false);

  const clamped = Math.max(min, Math.min(max, Number(value ?? min)));
  const pct = active && max > min ? ((clamped - min) / (max - min)) * 100 : 0;
  const displayVal = active ? Math.round(clamped) : min;

  const r = 80;
  const cx = 104;
  const cy = 104;
  const circumference = 2 * Math.PI * r;
  const arcLen = circumference * 0.75; // 270 degrees
  const filledLen = (arcLen * pct) / 100;

  const deg = 135 + (pct / 100) * 270;
  const rad = (deg * Math.PI) / 180;
  const knobX = cx + r * Math.cos(rad);
  const knobY = cy + r * Math.sin(rad);

  const palette = TONE_MAP[tone] || TONE_MAP.warm;
  const strokeColor = active && !disabled ? palette.arc : "var(--caelus-ink-muted)";

  const valueFromPointer = (clientX, clientY) => {
    const rect = dialRef.current?.getBoundingClientRect();
    if (!rect) return displayVal;
    const dx = clientX - (rect.left + rect.width / 2);
    const dy = clientY - (rect.top + rect.height / 2);
    let angle = (Math.atan2(dy, dx) * 180) / Math.PI;
    if (angle < 0) angle += 360;
    let shifted = (angle - 135 + 360) % 360;
    if (shifted > 270) shifted = shifted > 315 ? 0 : 270;
    const raw = min + (shifted / 270) * (max - min);
    return Math.max(min, Math.min(max, Math.round(raw / step) * step));
  };

  const handlePointerDown = (e) => {
    if (disabled) return;
    draggingRef.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    onChange?.(valueFromPointer(e.clientX, e.clientY));
  };

  const handlePointerMove = (e) => {
    if (!draggingRef.current || disabled) return;
    onChange?.(valueFromPointer(e.clientX, e.clientY));
  };

  const handlePointerUp = (e) => {
    if (!draggingRef.current || disabled) return;
    draggingRef.current = false;
    onChangeCommitted?.(valueFromPointer(e.clientX, e.clientY));
  };

  const stepBy = (delta) => {
    if (disabled) return;
    const next = Math.max(min, Math.min(max, displayVal + delta));
    onChange?.(next);
    onChangeCommitted?.(next);
  };

  return React.createElement(
    "div",
    {
      className,
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "12px",
      },
    },
    React.createElement(
      "div",
      {
        ref: dialRef,
        onPointerDown: handlePointerDown,
        onPointerMove: handlePointerMove,
        onPointerUp: handlePointerUp,
        style: {
          position: "relative",
          width: "208px",
          height: "208px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          userSelect: "none",
          touchAction: "none",
          cursor: disabled ? "not-allowed" : "pointer",
          opacity: disabled ? 0.5 : 1,
        },
      },
      React.createElement("div", {
        "aria-hidden": "true",
        style: {
          position: "absolute",
          inset: "20px",
          borderRadius: "999px",
          pointerEvents: "none",
          background: `radial-gradient(circle, ${palette.halo} 0%, transparent 72%)`,
          opacity: active && !disabled ? Math.max(0.24, pct / 100) : 0,
          transition: "opacity var(--caelus-dur-short) var(--caelus-ease)",
        },
      }),
      React.createElement(
        "svg",
        {
          width: 208,
          height: 208,
          viewBox: "0 0 208 208",
          "aria-hidden": "true",
          style: { display: "block" },
        },
        React.createElement("circle", {
          cx,
          cy,
          r,
          fill: "none",
          stroke: "var(--caelus-dial-track)",
          strokeWidth: 12,
          strokeLinecap: "round",
          strokeDasharray: `${arcLen} ${circumference}`,
          transform: `rotate(135 ${cx} ${cy})`,
        }),
        React.createElement("circle", {
          cx,
          cy,
          r,
          fill: "none",
          stroke: strokeColor,
          strokeWidth: 12,
          strokeLinecap: "round",
          strokeDasharray: `${filledLen} ${circumference}`,
          transform: `rotate(135 ${cx} ${cy})`,
        }),
        React.createElement("circle", {
          cx: knobX,
          cy: knobY,
          r: 9,
          fill: "var(--caelus-dial-knob-fill)",
          stroke: "var(--caelus-dial-knob-stroke)",
          strokeWidth: 2.5,
        })
      ),
      React.createElement(
        "div",
        {
          style: {
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
          },
        },
        React.createElement(
          "span",
          {
            className: "caelus-num",
            style: {
              fontFamily: "var(--caelus-font-mono)",
              fontSize: "2.125rem",
              fontWeight: 300,
              lineHeight: 1,
              color: "var(--caelus-ink)",
            },
          },
          `${displayVal}${unit}`
        ),
        React.createElement(
          "span",
          {
            style: {
              marginTop: "6px",
              fontSize: "0.75rem",
              color: "var(--caelus-ink-2)",
            },
          },
          sublabel ? `${sublabel} · ${label}` : label
        )
      )
    ),
    React.createElement(
      "div",
      {
        style: {
          width: "100%",
          display: "flex",
          alignItems: "center",
          gap: "12px",
        },
      },
      React.createElement(
        "button",
        {
          type: "button",
          disabled,
          "aria-label": `Decrease ${label} by 10${unit}`,
          onClick: () => stepBy(-10),
          className: "caelus-press",
          style: {
            width: "44px",
            height: "44px",
            borderRadius: "999px",
            border: "1px solid var(--caelus-glass-border-strong, var(--caelus-border))",
            background: "var(--caelus-glass-bg-strong, var(--caelus-surface))",
            color: "var(--caelus-ink)",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: disabled ? "not-allowed" : "pointer",
            flexShrink: 0,
          },
        },
        React.createElement(
          "svg",
          {
            width: 16,
            height: 16,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: 1.5,
            strokeLinecap: "round",
            "aria-hidden": "true",
          },
          React.createElement("path", { d: "M5 12h14" })
        )
      ),
      React.createElement(
        "div",
        {
          style: {
            position: "relative",
            flex: 1,
            height: "36px",
            display: "flex",
            alignItems: "center",
          },
        },
        React.createElement(
          "div",
          {
            style: {
              width: "100%",
              height: "7px",
              borderRadius: "999px",
              background: "var(--caelus-rail-track)",
              overflow: "hidden",
            },
          },
          React.createElement("div", {
            style: {
              width: `${pct}%`,
              height: "100%",
              borderRadius: "999px",
              background: palette.fill,
            },
          })
        ),
        React.createElement("input", {
          type: "range",
          min,
          max,
          step,
          value: displayVal,
          disabled,
          "aria-label": label,
          "aria-valuetext": `${displayVal}${unit}`,
          onChange: (e) => onChange?.(Number(e.target.value)),
          onPointerUp: (e) => onChangeCommitted?.(Number(e.currentTarget.value)),
          onKeyUp: (e) => onChangeCommitted?.(Number(e.currentTarget.value)),
          style: {
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            margin: 0,
            opacity: 0,
            cursor: disabled ? "not-allowed" : "pointer",
          },
        })
      ),
      React.createElement(
        "button",
        {
          type: "button",
          disabled,
          "aria-label": `Increase ${label} by 10${unit}`,
          onClick: () => stepBy(10),
          className: "caelus-press",
          style: {
            width: "44px",
            height: "44px",
            borderRadius: "999px",
            border: "1px solid var(--caelus-glass-border-strong, var(--caelus-border))",
            background: "var(--caelus-glass-bg-strong, var(--caelus-surface))",
            color: "var(--caelus-ink)",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: disabled ? "not-allowed" : "pointer",
            flexShrink: 0,
          },
        },
        React.createElement(
          "svg",
          {
            width: 16,
            height: 16,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: 1.5,
            strokeLinecap: "round",
            "aria-hidden": "true",
          },
          React.createElement("path", { d: "M12 5v14M5 12h14" })
        )
      )
    )
  );
}
