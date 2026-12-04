"use client";
import React from "react";

const TONES = {
  local: {
    bg: "var(--caelus-ok-bg)",
    ink: "var(--caelus-ok-ink)",
    dot: "var(--caelus-ok-ink)",
    border: "var(--caelus-border-subtle)",
  },
  // STRICTLY reserved for live Caelus Hub / Voice Module hardware telemetry (never third-party chat/cloud bridges!)
  hardware_live: {
    bg: "var(--caelus-surface)",
    ink: "var(--caelus-ink)",
    dot: "var(--caelus-hw-aqua)",
    border: "var(--caelus-border)",
    liveTelemetry: true,
  },
  // Calm Slate accent for third-party cloud bridges (Tuya/Alexa/Google) and linked chat apps (WhatsApp/Telegram/Slack)
  cloud: {
    bg: "var(--caelus-surface)",
    ink: "var(--caelus-ink-2)",
    dot: "var(--caelus-accent)",
    border: "var(--caelus-border)",
  },
  warn: {
    bg: "var(--caelus-warn-bg)",
    ink: "var(--caelus-warn-ink)",
    dot: "var(--caelus-warn-ink)",
    border: "var(--caelus-border-subtle)",
  },
  danger: {
    bg: "var(--caelus-danger-bg)",
    ink: "var(--caelus-danger-ink)",
    dot: "var(--caelus-danger-ink)",
    border: "var(--caelus-border-subtle)",
  },
  offline: {
    bg: "var(--caelus-stone)",
    ink: "var(--caelus-ink-2)",
    dot: "var(--caelus-ink-muted)",
    border: "var(--caelus-border)",
  },
};

/**
 * Honest connectivity / transport badge.
 * Use tone="hardware_live" strictly for Caelus Hub / Voice Module live status;
 * use tone="cloud" (Slate dot) for third-party vendor bridges & chat integrations.
 */
export function CaelusStatusPill({ tone = "local", label, children, className = "", style, ...rest }) {
  const t = TONES[tone] || TONES.local;
  const content = children ?? label;
  return React.createElement(
    "span",
    {
      className: `${t.liveTelemetry ? "status-live" : ""} ${className}`.trim(),
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: "7px",
        minHeight: "38px",
        padding: "0 14px",
        borderRadius: "999px",
        background: t.bg,
        color: t.ink,
        border: `1px solid ${t.border}`,
        fontSize: "0.75rem",
        fontWeight: 500,
        lineHeight: 1.2,
        whiteSpace: "nowrap",
        ...style,
      },
      ...rest,
    },
    React.createElement("span", {
      "aria-hidden": "true",
      className: t.liveTelemetry ? "status-live-dot" : undefined,
      style: {
        width: "7px",
        height: "7px",
        borderRadius: "50%",
        background: t.dot,
        flexShrink: 0,
      },
    }),
    content
  );
}
