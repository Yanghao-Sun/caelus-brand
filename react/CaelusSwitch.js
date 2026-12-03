"use client";
import React, { forwardRef } from "react";

/**
 * Tactile Caelus Switch (>= 44x52px accessible hit target wrapping a calm 50x28px Dusk/Stone track).
 */
export const CaelusSwitch = forwardRef(function CaelusSwitch(
  {
    id,
    checked = false,
    disabled = false,
    onChange,
    label = "Toggle",
    className = "",
    style,
    ...rest
  },
  ref
) {
  return React.createElement(
    "button",
    {
      ref,
      id,
      type: "button",
      role: "switch",
      "aria-checked": checked,
      "aria-label": rest["aria-labelledby"] ? undefined : label,
      disabled,
      onClick: () => !disabled && onChange?.(!checked),
      className,
      style: {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        minWidth: "52px",
        minHeight: "44px",
        padding: 0,
        border: 0,
        borderRadius: "999px",
        background: "transparent",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.48 : 1,
        flexShrink: 0,
        ...style,
      },
      ...rest,
    },
    React.createElement(
      "span",
      {
        "aria-hidden": "true",
        style: {
          position: "relative",
          display: "inline-flex",
          alignItems: "center",
          width: "50px",
          height: "28px",
          borderRadius: "999px",
          background: checked ? "var(--caelus-switch-on-bg, var(--caelus-dusk))" : "var(--caelus-switch-off-bg, var(--caelus-stone))",
          border: `1px solid ${checked ? "var(--caelus-switch-on-bg, var(--caelus-dusk))" : "var(--caelus-border)"}`,
          transition:
            "background-color var(--caelus-dur-micro) var(--caelus-ease), border-color var(--caelus-dur-micro) var(--caelus-ease)",
        },
      },
      React.createElement("span", {
        style: {
          width: "22px",
          height: "22px",
          borderRadius: "50%",
          background: checked ? "var(--caelus-switch-thumb-on, var(--caelus-surface))" : "var(--caelus-switch-thumb-off, var(--caelus-surface))",
          boxShadow: "var(--caelus-shadow-subtle)",
          transform: checked ? "translateX(24px)" : "translateX(2px)",
          transition: "transform var(--caelus-dur-micro) var(--caelus-ease)",
        },
      })
    )
  );
});
