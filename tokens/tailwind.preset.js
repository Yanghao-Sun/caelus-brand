/** @type {import('tailwindcss').Config} */
// Caelus Brand Canonical Tailwind Preset (v1.2.0)
// Maps colors, ink hierarchy, semantic statuses, Light/Dark glass tokens, Kelvin physics,
// Dusk-tinted shadows, WCAG 3:1 input borders, and rings strictly to --caelus-* CSS custom properties.
export default {
  theme: {
    extend: {
      colors: {
        caelus: {
          dawn: "var(--caelus-dawn)",
          "dawn-soft": "var(--caelus-dawn-soft)",
          ivory: "var(--caelus-ivory)",
          surface: "var(--caelus-surface)",
          stone: "var(--caelus-stone)",
          desk: "var(--caelus-desk)",
          mist: "var(--caelus-mist)",
          sky: "var(--caelus-sky)",
          twilight: "var(--caelus-twilight)",
          dusk: "var(--caelus-dusk)",
          night: "var(--caelus-night)",
          oled: "var(--caelus-oled)",
          accent: "var(--caelus-accent)",
          "accent-hover": "var(--caelus-accent-hover)",
          "hw-aqua": "var(--caelus-hw-aqua)",
          "data-primary": "var(--caelus-data-primary)",
          "data-secondary": "var(--caelus-data-secondary)",
          "data-signal": "var(--caelus-data-signal)",
          "risk-wash": "var(--caelus-risk-wash)",
          scrim: "var(--caelus-scrim)",
          "glass-bg": "var(--caelus-glass-bg)",
          "glass-strong": "var(--caelus-glass-bg-strong)",
          "glass-bar": "var(--caelus-glass-bar)",
          "glass-sheet": "var(--caelus-glass-sheet)",
          "kelvin-warm": "var(--caelus-kelvin-warm)",
          "kelvin-soft": "var(--caelus-kelvin-soft)",
          "kelvin-daylight": "var(--caelus-kelvin-daylight)",
          "btn-primary-bg": "var(--caelus-btn-primary-bg)",
          "btn-primary-ink": "var(--caelus-btn-primary-ink)",
          "cmf-pebble-ivory": "var(--caelus-cmf-pebble-ivory)",
          "cmf-dusk-navy": "var(--caelus-cmf-dusk-navy)",
          "cmf-warm-mist": "var(--caelus-cmf-warm-mist)",
          ink: "var(--caelus-ink)",
          "ink-2": "var(--caelus-ink-2)",
          "ink-muted": "var(--caelus-ink-muted)",
          "ink-on-dark": "var(--caelus-ink-on-dark)",
          "ink-on-dark-2": "var(--caelus-ink-on-dark-2)",
          "ink-on-dark-muted": "var(--caelus-ink-on-dark-muted)",
          "ok-bg": "var(--caelus-ok-bg)",
          "ok-ink": "var(--caelus-ok-ink)",
          "warn-bg": "var(--caelus-warn-bg)",
          "warn-ink": "var(--caelus-warn-ink)",
          "danger-bg": "var(--caelus-danger-bg)",
          "danger-ink": "var(--caelus-danger-ink)",
          "border-subtle": "var(--caelus-border-subtle)",
          border: "var(--caelus-border)",
          "border-strong": "var(--caelus-border-strong)",
          "input-border": "var(--caelus-input-border)",
          "border-on-dark": "var(--caelus-border-on-dark)"
        },
        background: "var(--caelus-ivory)",
        foreground: "var(--caelus-ink)",
        card: {
          DEFAULT: "var(--caelus-surface)",
          foreground: "var(--caelus-ink)"
        },
        primary: {
          DEFAULT: "var(--caelus-btn-primary-bg)",
          foreground: "var(--caelus-btn-primary-ink)"
        },
        secondary: {
          DEFAULT: "var(--caelus-stone)",
          foreground: "var(--caelus-ink)"
        },
        muted: {
          DEFAULT: "var(--caelus-stone)",
          foreground: "var(--caelus-ink-muted)"
        },
        accent: {
          DEFAULT: "var(--caelus-accent)",
          foreground: "var(--caelus-accent-ink)"
        },
        destructive: {
          DEFAULT: "var(--caelus-danger-ink)",
          foreground: "var(--caelus-ivory)"
        },
        border: "var(--caelus-border)",
        ring: "var(--caelus-focus)"
      },
      borderColor: {
        DEFAULT: "var(--caelus-border)",
        subtle: "var(--caelus-border-subtle)",
        strong: "var(--caelus-border-strong)",
        "on-dark": "var(--caelus-border-on-dark)"
      },
      ringColor: {
        DEFAULT: "var(--caelus-focus)"
      },
      fontFamily: {
        sans: ["var(--caelus-font-sans)"],
        heading: ["var(--caelus-font-sans)"],
        body: ["var(--caelus-font-sans)"],
        mono: ["var(--caelus-font-mono)"]
      },
      borderRadius: {
        xs: "var(--caelus-radius-xs)",
        sm: "var(--caelus-radius-sm)",
        md: "var(--caelus-radius-md)",
        lg: "var(--caelus-radius-lg)",
        xl: "var(--caelus-radius-xl)",
        pill: "var(--caelus-radius-pill)"
      },
      boxShadow: {
        sm: "var(--caelus-shadow-subtle)",
        DEFAULT: "var(--caelus-shadow-subtle)",
        md: "var(--caelus-shadow-card)",
        lg: "var(--caelus-shadow-lift)",
        xl: "var(--caelus-shadow-popover)",
        "caelus-subtle": "var(--caelus-shadow-subtle)",
        "caelus-card": "var(--caelus-shadow-card)",
        "caelus-lift": "var(--caelus-shadow-lift)",
        "caelus-popover": "var(--caelus-shadow-popover)"
      },
      transitionTimingFunction: {
        caelus: "var(--caelus-ease)",
        "caelus-out": "var(--caelus-ease-out)"
      }
    }
  }
};
