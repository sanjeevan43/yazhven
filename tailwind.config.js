/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          sky: "#38BDF8",           // Logo Sky Blue highlight
          skyDeep: "#0EA5E9",       // Primary accessible Sky Blue
          violet: "#7C3AED",        // Logo Royal Purple
          violetHover: "#6D28D9",
          purpleSoft: "#8B5CF6",
          cyan: "#38BDF8",          // Alias to Sky Blue
          bg: "#FFFFFF",            // Crisp White background
          bgAlt: "#F8FAFF",         // Soft Sky-Lavender white tint
          surface: "#F5F3FF",       // Light Lavender surface
          text: "#0F172A",          // Crisp Slate heading text
          muted: "#475569",         // Readable Slate body text
          plum: "#1E1B4B",          // Deep Indigo-Purple contrast
          border: "#E2E8F0",        // Clean hairline border
          borderLight: "#EDE9FE",
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        serifItalic: ['"Instrument Serif"', 'Georgia', 'serif'],
        headline: ['"Plus Jakarta Sans"', '"Helvetica Neue"', 'Helvetica', 'Arial', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'Menlo', 'monospace'],
      },
      boxShadow: {
        'subtle': '0 1px 3px 0 rgba(15, 23, 42, 0.05), 0 1px 2px -1px rgba(15, 23, 42, 0.04)',
        'card': '0 6px 24px -4px rgba(14, 165, 233, 0.08), 0 2px 8px -2px rgba(124, 58, 237, 0.06)',
        'card-hover': '0 14px 34px -6px rgba(124, 58, 237, 0.14), 0 4px 12px -2px rgba(14, 165, 233, 0.12)',
        'glow-violet': '0 0 28px -6px rgba(124, 58, 237, 0.35)',
        'glow-sky': '0 0 28px -6px rgba(56, 189, 248, 0.35)',
      },
      borderRadius: {
        'sm': '4px',
        'md': '6px',
        'lg': '10px',
        'xl': '14px',
        '2xl': '18px',
      }
    },
  },
  plugins: [],
}
