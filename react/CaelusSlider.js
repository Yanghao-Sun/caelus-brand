"use client";
import React, { useId } from "react";

/**
 * Controlled Caelus Slider supporting both:
 * - variant="range"    : Precision thin track with Dusk left-fill (sandboxes / settings)
 * - variant="scrubber" : Volumetric 44px tactile dimmer/curtain bar (Sonos / Apple Home feel)
 * Safely clamps value within [min, max] so DOM state and readout never diverge.
 */
export function CaelusSlider({
  id,
  label,
  value,
  min = 0,
  max = 100,
  step = 1,
  unit = "%",
  variant = "range",
  tone,
  active = true,
  disabled = false,
  formatValue,
  onChange,
  onChangeCommitted,
  className = "",
}) {
  const autoId = useId();
  const inputId = id || autoId;
  const clamped = Math.max(min, Math.min(max, Number(value ?? min)));
  const pct = max > min ? ((clamped - min) / (max - min)) * 100 : 0;
  const display = formatValue ? formatValue(clamped) : `${clamped}${unit}`;
  const isScrubber = variant === "scrubber";

  const labelRow =
    label &&
    React.createElement(
      "div",
      {
        style: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          gap: "8px",
          marginBottom: isScrubber ? "6px" : "2px",
        },
      },
      React.createElement(
        "label",
        {
          htmlFor: inputId,
          style: {
            fontSize: "0.8125rem",
            fontWeight: 500,
            color: "var(--caelus-ink-2)",
          },
        },
        label
      ),
      React.createElement(
        "span",
        {
          className: "caelus-num",
          style: {
            fontFamily: "var(--caelus-font-mono)",
            fontSize: "0.8125rem",
            fontWeight: 500,
            color: disabled || !active ? "var(--caelus-ink-muted)" : "var(--caelus-ink)",
          },
        },
        display
      )
    );

  const inputProps = {
    id: inputId,
    type: "range",
    min,
    max,
    step,
    value: clamped,
    disabled,
    "aria-valuetext": display,
    onChange: (e) => onChange?.(Number(e.target.value)),
    onPointerUp: (e) => onChangeCommitted?.(Number(e.currentTarget.value)),
    onKeyUp: (e) => onChangeCommitted?.(Number(e.currentTarget.value)),
  };

  if (isScrubber) {
    return React.createElement(
      "div",
      { className },
      labelRow,
      React.createElement(
        "div",
        {
          className: "caelus-scrubber-wrap",
          "data-active": String(Boolean(active) && !disabled),
          "data-disabled": String(Boolean(disabled)),
          "data-tone": tone || undefined,
          style: { "--range-pct": `${pct}%` },
        },
        React.createElement("div", { className: "caelus-scrubber-fill", "aria-hidden": "true" }),
        React.createElement("input", {
          ...inputProps,
          className: "caelus-scrubber-input",
        })
      )
    );
  }

  return React.createElement(
    "div",
    { className },
    labelRow,
    React.createElement("input", {
      ...inputProps,
      className: "caelus-range",
      style: { "--range-pct": `${pct}%` },
    })
  );
}
