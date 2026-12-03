"use client";
import React, { useEffect, useId, useRef, useState } from "react";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Destructive / Irreversible Confirmation Modal (strictly reserved per 04-surface-product-ui.md §1.2).
 * Focuses Cancel / non-destructive action by default, traps keyboard Tab, restores focus, and locks scroll.
 */
export function CaelusModal({
  open = false,
  onClose,
  title,
  subtitle,
  initialFocusRef,
  contained = false,
  children,
}) {
  const titleId = useId();
  const descId = useId();
  const panelRef = useRef(null);
  const closeBtnRef = useRef(null);
  const prevFocusRef = useRef(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (!open) {
      setEntered(false);
      return;
    }
    prevFocusRef.current = document.activeElement;
    const raf = requestAnimationFrame(() => setEntered(true));
    const prevOverflow = document.body.style.overflow;
    if (!contained) document.body.style.overflow = "hidden";

    const timer = setTimeout(() => {
      const target = initialFocusRef?.current || closeBtnRef.current || panelRef.current;
      target?.focus?.();
    }, 10);

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose?.();
        return;
      }
      if (e.key === "Tab" && panelRef.current) {
        const nodes = [...panelRef.current.querySelectorAll(FOCUSABLE)].filter(
          (n) => n.offsetParent !== null
        );
        if (nodes.length === 0) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
      if (!contained) document.body.style.overflow = prevOverflow;
      prevFocusRef.current?.focus?.();
    };
  }, [open, onClose, contained, initialFocusRef]);

  if (!open) return null;

  return React.createElement(
    "div",
    {
      role: "alertdialog",
      "aria-modal": "true",
      "aria-labelledby": title ? titleId : undefined,
      "aria-describedby": subtitle ? descId : undefined,
      style: {
        position: contained ? "absolute" : "fixed",
        inset: 0,
        zIndex: 70,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        background: "var(--caelus-scrim)",
        backdropFilter: "blur(4px)",
        opacity: entered ? 1 : 0,
        transition: "opacity var(--caelus-dur-short) var(--caelus-ease)",
      },
      onClick: (e) => {
        if (e.target === e.currentTarget) onClose?.();
      },
    },
    React.createElement(
      "div",
      {
        ref: panelRef,
        tabIndex: -1,
        style: {
          width: "min(460px, 100%)",
          background: "var(--caelus-glass-sheet, var(--caelus-surface))",
          backdropFilter: "var(--caelus-sheet-blur, none)",
          WebkitBackdropFilter: "var(--caelus-sheet-blur, none)",
          color: "var(--caelus-ink)",
          border: "1px solid var(--caelus-glass-border-strong, var(--caelus-border))",
          borderRadius: "20px",
          boxShadow: "var(--caelus-shadow-lift)",
          padding: "24px",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          transform: entered ? "scale(1)" : "scale(0.97)",
          opacity: entered ? 1 : 0,
          transition:
            "transform var(--caelus-dur-short) var(--caelus-ease-out), opacity var(--caelus-dur-short) var(--caelus-ease)",
        },
      },
      React.createElement(
        "div",
        {
          style: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: "12px",
          },
        },
        React.createElement(
          "div",
          null,
          title &&
            React.createElement(
              "h2",
              { id: titleId, style: { margin: 0, fontSize: "1.1875rem", fontWeight: 500 } },
              title
            ),
          subtitle &&
            React.createElement(
              "p",
              { id: descId, style: { margin: "4px 0 0", fontSize: "0.875rem", color: "var(--caelus-ink-2)" } },
              subtitle
            )
        ),
        React.createElement(
          "button",
          {
            ref: closeBtnRef,
            type: "button",
            onClick: onClose,
            "aria-label": "Close dialog",
            style: {
              minWidth: "44px",
              minHeight: "44px",
              borderRadius: "999px",
              border: "1px solid var(--caelus-border-subtle)",
              background: "var(--caelus-ivory)",
              color: "var(--caelus-ink)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              flexShrink: 0,
            },
          },
          React.createElement(
            "svg",
            {
              width: 18,
              height: 18,
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: 1.5,
              strokeLinecap: "round",
            },
            React.createElement("path", { d: "M18 6L6 18M6 6l12 12" })
          )
        )
      ),
      children
    )
  );
}
