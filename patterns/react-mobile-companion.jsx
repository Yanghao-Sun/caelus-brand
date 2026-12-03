// Caelus Pattern: react-mobile-companion (Surface: product_ui, v1.1.0 — React + Tailwind Mobile App / PWA)
// Phone-First Thumb-Zone Ergonomics (390x844 primary canvas):
// - Safe-area top/bottom insets + high-opacity frosted bars (zero scroll ghosting)
// - Automatic scroll reset on tab change (zero clipped sticky headings)
// - Contained Bottom Sheet inside desktop preview frames (`contained` prop)
import React, { useEffect, useRef } from "react";
import { CaelusWordmark, CaelusStatusPill, CaelusDrawer } from "@caelus/brand/react";

export function CaelusMobileAppShell({
  tabs,
  activeTab,
  onTab,
  online,
  contained = false,
  sheet,
  onCloseSheet,
  children,
}) {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
    if (!contained && typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "instant" });
  }, [activeTab, contained]);

  return (
    <div className="min-h-[100svh] bg-caelus-ivory text-caelus-ink font-sans flex flex-col max-w-[430px] mx-auto relative overflow-x-clip">
      {/* Safe-Area High-Opacity Frosted Header */}
      <header
        className="sticky top-0 z-20 px-4 pb-3 border-b border-subtle flex items-center justify-between gap-2"
        style={{
          paddingTop: "max(12px, env(safe-area-inset-top))",
          background: "linear-gradient(180deg, rgba(246, 232, 222, 0.97) 0%, rgba(249, 247, 244, 0.97) 100%)",
          backdropFilter: "blur(14px)",
        }}
      >
        <CaelusWordmark height={16} />
        <CaelusStatusPill tone={online ? "hardware_live" : "local"}>
          {online ? "Cloud AI" : "Local LAN"}
        </CaelusStatusPill>
      </header>

      {/* Thumb-Friendly Scrollable Content */}
      <main ref={scrollRef} className="flex-1 px-4 pt-4 pb-24 flex flex-col gap-5 overflow-y-auto">
        {children}
      </main>

      {/* 4-Tab High-Opacity Frosted Bottom Bar (single clean active indicator + safe-area) */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-30 border-t border-subtle px-2 pt-2 grid grid-cols-4 gap-1"
        style={{
          paddingBottom: "max(10px, env(safe-area-inset-bottom))",
          background: "rgba(252, 251, 249, 0.97)",
          backdropFilter: "blur(14px)",
        }}
      >
        {tabs.map((t) => {
          const active = t.id === activeTab;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => onTab(t.id)}
              aria-current={active ? "page" : undefined}
              className={`min-h-[52px] rounded-sm flex flex-col items-center justify-center gap-1 text-xs font-medium cursor-pointer transition-colors ${
                active ? "text-caelus-ink bg-caelus-dawn-soft" : "text-caelus-ink-muted"
              }`}
            >
              {t.icon}
              <span>{t.label}</span>
            </button>
          );
        })}
      </nav>

      <CaelusDrawer
        open={Boolean(sheet)}
        onClose={onCloseSheet}
        title={sheet?.title}
        subtitle={sheet?.subtitle}
        side="bottom"
        contained={contained}
      >
        {sheet?.content}
      </CaelusDrawer>
    </div>
  );
}
