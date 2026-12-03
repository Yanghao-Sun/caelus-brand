"use client";
import React, { forwardRef } from "react";

const B01_PATH =
  "M162.86 124.87 A41.04 38 0 1 1 162.86 71.13 L154.73 78.61 A29.54 27.42 0 1 0 154.73 117.39 Z M202.95 62 H220.96 L240.25 134 H228.35 L211.96 72.83 L195.57 134 H183.66 Z M262.61 62 H318.61 V72.58 H274.11 V91.27 H307.41 V101.85 H274.11 V123.42 H318.61 V134 H262.61 Z M344.61 62 H356.11 V123.42 H391.61 V134 H344.61 Z M410.85 62 H422.35 V103.5 A21 21 0 0 0 464.35 103.5 V62 H475.85 V103.5 A32.5 32.5 0 0 1 410.85 103.5 Z M553.5 70.79 A28 21.59 0 1 0 529.25 103.17 A18.5 11.24 0 1 1 513.23 120.03 L503.27 125.21 A30 21.59 0 1 0 529.25 92.83 A16.5 11.24 0 1 1 543.54 75.97 Z M568.12 127.87 A7.13 7.13 0 1 1 582.38 127.87 A7.13 7.13 0 1 1 568.12 127.87 Z";

/**
 * Canonical Caelus B01 Flagship Balanced SVG Wordmark (6.1875:1).
 * Enforces >= 14.25px minimum height (~88px width) to honor logos/usage.md.
 */
export const CaelusWordmark = forwardRef(function CaelusWordmark(
  { height = 18, className = "", label = "CAELUS.", style, ...rest },
  ref
) {
  const safeHeight = Math.max(14.25, Number(height) || 18);
  const width = Math.round(safeHeight * 6.1875 * 10) / 10;
  return React.createElement(
    "svg",
    {
      ref,
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "90 58 495 80",
      width,
      height: safeHeight,
      role: "img",
      "aria-label": label,
      className: `caelus-wordmark ${className}`.trim(),
      style: {
        height: `${safeHeight}px`,
        width: `${width}px`,
        flexShrink: 0,
        display: "inline-block",
        ...style,
      },
      ...rest,
    },
    React.createElement("title", null, label),
    React.createElement("path", { fill: "currentColor", d: B01_PATH })
  );
});
