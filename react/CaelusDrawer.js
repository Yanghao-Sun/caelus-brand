"use client";
import React, { useEffect, useId, useRef, useState } from "react";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Accessible Caelus Inspector Drawer (`side="right"` desktop) or Mobile Bottom Sheet (`side="bottom"`).
 * Features: Esc dismiss, Tab focus trap, initial focus + focus restoration, body scroll-lock,
 * safe-area-inset-bottom, composited transform/opacity transition, and optional `contained` mode
 * for desktop phone-preview shells.
 */
export function CaelusDrawer({
  open = false,
  onClose,
  title,
  subtitle,
  side = "right",
  contained = false,
  initialFocusRef,
  closeButtonProps,
  className = "",
  children,
}) {
  const titleId = useId();
  const descId = useId();
  const panelRef = useRef(null);
  const closeBtnRef = useRef(null);
  const prevFocusRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (!open) {
      setEntered(false);
      return;
    }
    prevFocusRef.current = document.activeElement;
    const raf = requestAnimationFrame(() => setEntered(true));

    // Lock background scroll unless contained inside a studio preview shell
    const prevOverflow = document.body.style.overflow;
    if (!contained) document.body.style.overflow = "hidden";

    // Move initial focus inside dialog
    const focusTimer = setTimeout(() => {
      const target = initialFocusRef?.current || closeBtnRef.current || panelRef.current;
      target?.focus?.();
    }, 10);

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onCloseRef.current?.();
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
      clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      if (!contained) document.body.style.overflow = prevOverflow;
      prevFocusRef.current?.focus?.();
    };
  }, [open, contained, initialFocusRef]);

  if (!open) return null;

  const isBottom = side === "bottom";
  const hiddenTransform = isBottom ? "translateY(24px)" : "translateX(28px)";

  return React.createElement(
    "div",
    {
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": title ? titleId : undefined,
      "aria-describedby": subtitle ? descId : undefined,
      "aria-label": title ? undefined : "Inspector",
      style: {
        position: contained ? "absolute" : "fixed",
        inset: 0,
        zIndex: 60,
        display: "flex",
        justifyContent: isBottom ? "center" : "flex-end",
        alignItems: isBottom ? "flex-end" : "stretch",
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
        className,
        style: {
          width: isBottom ? "100%" : "min(420px, 100%)",
          maxWidth: isBottom ? (contained ? "100%" : "480px") : "420px",
          maxHeight: isBottom ? "86%" : "100%",
          overflowY: "auto",
          background: "var(--caelus-glass-sheet, var(--caelus-surface))",
          backdropFilter: "var(--caelus-sheet-blur, none)",
          WebkitBackdropFilter: "var(--caelus-sheet-blur, none)",
          color: "var(--caelus-ink)",
          borderLeft: isBottom ? "none" : "1px solid var(--caelus-glass-border-strong, var(--caelus-border))",
          borderTop: isBottom ? "1px solid var(--caelus-glass-specular, var(--caelus-border))" : "none",
          borderRadius: isBottom ? "24px 24px 0 0" : "0",
          boxShadow: "var(--caelus-shadow-lift)",
          padding: isBottom
            ? "12px 20px max(24px, env(safe-area-inset-bottom))"
            : "24px",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          transform: entered ? "translate(0, 0)" : hiddenTransform,
          opacity: entered ? 1 : 0,
          transition:
            "transform var(--caelus-dur-short) var(--caelus-ease-out), opacity var(--caelus-dur-short) var(--caelus-ease)",
        },
      },
      isBottom &&
        React.createElement("div", {
          "aria-hidden": "true",
          style: {
            width: "36px",
            height: "4px",
            borderRadius: "999px",
            background: "var(--caelus-border)",
            margin: "0 auto 4px",
          },
        }),
      React.createElement(
        "div",
        {
          style: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: "12px",
            paddingBottom: "14px",
            borderBottom: "1px solid var(--caelus-border-subtle)",
          },
        },
        React.createElement(
          "div",
          { style: { minWidth: 0 } },
          title &&
            React.createElement(
              "h2",
              {
                id: titleId,
                style: { fontSize: "1.1875rem", fontWeight: 500, lineHeight: 1.25, margin: 0 },
              },
              title
            ),
          subtitle &&
            React.createElement(
              "p",
              {
                id: descId,
                style: { fontSize: "0.875rem", color: "var(--caelus-ink-muted)", margin: "4px 0 0" },
              },
              subtitle
            )
        ),
        React.createElement(
          "button",
          {
            "aria-label": "Close panel",
            ...closeButtonProps,
            ref: closeBtnRef,
            type: "button",
            onClick: (e) => {
              closeButtonProps?.onClick?.(e);
              if (!e.defaultPrevented) onCloseRef.current?.();
            },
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
              ...(closeButtonProps?.style || {}),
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
