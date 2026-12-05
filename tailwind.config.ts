import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      screens: {
        "3xl": "1920px",
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },
        secondary: { DEFAULT: "hsl(var(--secondary))", foreground: "hsl(var(--secondary-foreground))" },
        muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },
        accent: { DEFAULT: "hsl(var(--accent))", foreground: "hsl(var(--accent-foreground))" },
        card: { DEFAULT: "hsl(var(--card))", foreground: "hsl(var(--card-foreground))" },
        success: { DEFAULT: "hsl(var(--success))", foreground: "hsl(var(--success-foreground))" },
        warning: { DEFAULT: "hsl(var(--warning))", foreground: "hsl(var(--warning-foreground))" },
        hero: { DEFAULT: "hsl(var(--hero))", foreground: "hsl(var(--hero-foreground))", muted: "hsl(var(--hero-muted))" },
        tone: {
          blue: "hsl(var(--tone-blue))",
          violet: "hsl(var(--tone-violet))",
          green: "hsl(var(--tone-green))",
          orange: "hsl(var(--tone-orange))",
          slate: "hsl(var(--tone-slate))",
        },
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
        display: ["var(--font-display)", "var(--font-dm-sans)", "sans-serif"],
        mono: ["SFMono-Regular", "Consolas", "Liberation Mono", "monospace"],
      },
      fontSize: {
        "2xs": ["0.6875rem", { lineHeight: "1.5" }],
      },
      borderRadius: {
        xl: "calc(var(--radius) + 4px)",
        "2xl": "calc(var(--radius) + 8px)",
      },
      boxShadow: {
        card: "0 1px 2px hsl(var(--foreground) / 0.05)",
        lift: "0 12px 28px -8px hsl(var(--foreground) / 0.16)",
        pass: "0 18px 40px -12px hsl(232 45% 8% / 0.55)",
        search: "0 16px 40px -12px hsl(232 45% 8% / 0.45)",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "hero-arrive": {
          from: { opacity: "0.55", translate: "0 12px" },
          to: { opacity: "1", translate: "0 0" },
        },
      },
      animation: {
        "hero-arrive": "hero-arrive 430ms var(--ease-out) backwards",
      },
    },
  },
  plugins: [animate],
};

export default config;
