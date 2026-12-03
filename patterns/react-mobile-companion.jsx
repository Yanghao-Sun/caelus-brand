// Caelus Pattern: react-mobile-companion (Surface: product_ui, v1.2.0 — React + Tailwind Mobile App / PWA)
// Unified One-Button Exchange-Ready Light (Circadian Liquid Glass) <-> Dark (Nocturnal Velvet):
// - Single `useCaelusTheme()` + `<CaelusThemeToggle />` swaps themes instantaneously via `data-caelus-theme`
// - Floating optical glass / smoked velvet bottom capsule + pb-32 scroll clearance (zero occlusion)
// - Automatic scroll reset on tab change + contained Bottom Sheet for CaelusRotaryDial
import React, { useEffect, useRef } from "react";
import {
  CaelusWordmark,
  CaelusThemeToggle,
  useCaelusTheme,
  CaelusStatusPill,
  CaelusDrawer,
} from "@caelus/brand/react";

export function CaelusMobileAppShell({
  tabs,
  activeTab,
  onTab,
  online,
  atmosphere = "evening",
  contained = false,
  sheet,
  onCloseSheet,
  children,
}) {
  const scrollRef = useRef(null);
  const { resolvedTheme, toggleTheme } = useCaelusTheme({ defaultMode: "light" });

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
    if (!contained && typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "instant" });
  }, [activeTab, contained]);

  return (
    <div
      data-caelus-theme={resolvedTheme}
      data-caelus-atmosphere={atmosphere}
      className="caelus-circadian-canvas min-h-[100svh] text-caelus-ink font-sans flex flex-col max-w-[430px] mx-auto relative overflow-x-clip"
    >
      {/* Safe-Area Sticky Header: B01 + One-Button Light/Dark Toggle + Single Connectivity Pill */}
      <header
        className="sticky top-0 z-20 px-4 pb-2 flex items-center justify-between gap-2"
        style={{
          paddingTop: "max(12px, env(safe-area-inset-top))",
          background: "var(--caelus-glass-bar)",
          backdropFilter: "blur(22px) saturate(1.45)",
          borderBottom: "1px solid var(--caelus-glass-border)",
        }}
      >
        <CaelusWordmark height={15} />
        <div className="flex items-center gap-2">
          <CaelusThemeToggle theme={resolvedTheme} onToggle={toggleTheme} variant="icon" />
          <CaelusStatusPill tone={online ? "hardware_live" : "local"}>
            {online ? "Cloud AI" : "Local LAN"}
          </CaelusStatusPill>
        </div>
      </header>

      {/* Thumb-Friendly Scrollable Content (pb-32 clears floating capsule cleanly) */}
      <main ref={scrollRef} className="flex-1 px-4 pt-4 pb-32 flex flex-col gap-5 overflow-y-auto">
        {children}
      </main>

      {/* Floating Glass / Smoked Velvet Capsule Bottom Bar */}
      <div
        aria-hidden="true"
        className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] h-[108px] pointer-events-none z-20"
        style={{ background: "var(--caelus-bottom-fade)" }}
      />
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[calc(100%-32px)] max-w-[398px] z-30"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div
          className="grid grid-cols-4 gap-1 p-1 rounded-pill"
          style={{
            background: "var(--caelus-glass-bar)",
            backdropFilter: "blur(28px) saturate(1.55)",
            border: "1px solid var(--caelus-glass-border-strong)",
            boxShadow: "inset 0 1px 0 var(--caelus-glass-specular), var(--caelus-glass-shadow-float)",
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
                className="caelus-press min-h-[48px] rounded-pill flex flex-col items-center justify-center gap-1 text-[11px] font-medium cursor-pointer border-0"
                style={{
                  background: active ? "var(--caelus-nav-active-bg)" : "transparent",
                  color: active ? "var(--caelus-ink)" : "var(--caelus-ink-2)",
                }}
              >
                {t.icon}
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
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
