/** @type {import('tailwindcss').Config} */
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
          "cmf-pebble-ivory": "var(--caelus-cmf-pebble-ivory)",
          "cmf-dusk-navy": "var(--caelus-cmf-dusk-navy)",
          "cmf-warm-mist": "var(--caelus-cmf-warm-mist)"
        },
        background: "var(--caelus-ivory)",
        foreground: "var(--caelus-ink)",
        card: {
          DEFAULT: "var(--caelus-surface)",
          foreground: "var(--caelus-ink)"
        },
        primary: {
          DEFAULT: "var(--caelus-dusk)",
          foreground: "var(--caelus-ivory)"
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
