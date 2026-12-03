import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--app-font)"],
        display: ["var(--display-font)"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"]
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: "hsl(var(--card))",
        "card-foreground": "hsl(var(--card-foreground))",
        primary: "hsl(var(--primary))",
        "primary-foreground": "hsl(var(--primary-foreground))",
        secondary: "hsl(var(--secondary))",
        "secondary-foreground": "hsl(var(--secondary-foreground))",
        muted: "hsl(var(--muted))",
        "muted-foreground": "hsl(var(--muted-foreground))",
        accent: "hsl(var(--accent))",
        "accent-foreground": "hsl(var(--accent-foreground))",
        border: "hsl(var(--border))",
        warning: "hsl(var(--warning))",
        "warning-soft": "hsl(var(--warning-soft))",
        ink: "hsl(var(--ink))"
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1rem",
        "3xl": "1.25rem"
      },
      boxShadow: {
        none: "none",
        sm: "0 1px 2px rgb(16 24 40 / 0.05)",
        DEFAULT: "0 1px 3px rgb(16 24 40 / 0.08)",
        md: "0 4px 12px rgb(16 24 40 / 0.08)",
        lg: "0 12px 32px rgb(16 24 40 / 0.12)",
        xl: "0 20px 48px rgb(16 24 40 / 0.16)",
        "2xl": "0 24px 64px rgb(16 24 40 / 0.2)",
        inner: "none",
        clay: "none",
        "clay-sm": "none",
        "clay-inset": "none",
        rider: "none",
        "rider-sm": "none",
        "rider-inset": "none"
      }
    }
  },
  plugins: []
} satisfies Config;
