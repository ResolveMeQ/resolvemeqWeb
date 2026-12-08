/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        display: ["Newsreader", "Georgia", "serif"],
        sans: ["IBM Plex Sans", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        paper: "#F7F6F2",
        ink: "#0B1220",
        muted: "#5C6570",
        line: "#D9D6CF",
        brand: {
          DEFAULT: "#0B5C48",
          fg: "#E7F3EE",
          soft: "#3D9B7F",
        },
        // Compat alias for restyled legacy pages
        primary: {
          400: "#3D9B7F",
          500: "#0B5C48",
          600: "#0B5C48",
          700: "#094A3A",
        },
        accent: {
          DEFAULT: "#9A3412",
        },
        success: "#1B7A4E",
        warning: "#9A6700",
        danger: "#B42318",
        surface: {
          dark: "#0B1220",
        },
      },

      boxShadow: {
        panel: "0 1px 0 rgba(11,18,32,0.06), 0 12px 32px -16px rgba(11,18,32,0.18)",
      },
      borderRadius: {
        sm: "6px",
        DEFAULT: "8px",
        md: "8px",
        lg: "10px",
        xl: "12px",
      },
      maxWidth: {
        content: "72rem",
      },
    },
  },
  plugins: [],
};
