/** @type {import('tailwindcss').Config} */
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        display: ["Schibsted Grotesk", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["Schibsted Grotesk", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        paper: v("paper"),
        surface: {
          DEFAULT: v("surface"),
          dark: v("surface-dark"),
        },
        ink: v("ink"),
        muted: v("muted"),
        line: v("line"),
        brand: {
          DEFAULT: v("brand"),
          fg: v("brand-fg"),
          soft: v("brand-soft"),
        },
        cobalt: {
          DEFAULT: "#1F4BFF",
          hover: "#1A3FD9",
          soft: "#6B8AFF",
          tint: "#E8EDFF",
        },
        accent: {
          DEFAULT: "#FF5A1F",
          hover: "#E84E15",
        },
        "on-dark": v("on-dark"),
        // Compat alias for legacy pages
        primary: {
          400: "#6B8AFF",
          500: "#1F4BFF",
          600: "#1F4BFF",
          700: "#1A3FD9",
        },
        success: v("success"),
        warning: v("warning"),
        danger: v("danger"),
      },
      boxShadow: {
        panel: "0 1px 0 rgba(12,15,20,0.04), 0 12px 32px -18px rgba(12,15,20,0.22)",
        float: "0 1px 0 rgba(12,15,20,0.04), 0 28px 64px -16px rgba(12,15,20,0.32)",
      },
      borderRadius: {
        sm: "6px",
        DEFAULT: "8px",
        md: "8px",
        lg: "10px",
        xl: "14px",
        "2xl": "20px",
      },
      maxWidth: {
        content: "84rem",
      },
    },
  },
  plugins: [],
};
