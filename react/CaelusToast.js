"use client";
import React from "react";

/**
 * Calm non-blocking toast pill (`role="status"`, auto-dismissed by parent).
 * Never collides with active mobile controls when placed cleanly at top-center or bottom-right.
 */
export function CaelusToast({ message, position = "bottom-right", contained = false }) {
  if (!message) return null;
  const posStyle =
    position === "top-center"
      ? { top: "72px", left: "50%", transform: "translateX(-50%)" }
      : { bottom: "20px", right: "24px" };

  return React.createElement(
    "div",
    {
      role: "status",
      "aria-live": "polite",
      style: {
        position: contained ? "absolute" : "fixed",
        zIndex: 55,
        maxWidth: "min(360px, calc(100% - 32px))",
        padding: "10px 16px",
        borderRadius: "999px",
        background: "var(--caelus-toast-bg, var(--caelus-dusk))",
        color: "var(--caelus-toast-ink, var(--caelus-ivory))",
        boxShadow: "var(--caelus-shadow-popover)",
        fontSize: "0.8125rem",
        fontWeight: 500,
        lineHeight: 1.35,
        pointerEvents: "none",
        ...posStyle,
      },
    },
    message
  );
}
