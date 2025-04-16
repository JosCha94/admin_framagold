import { calcPlugin } from "./tailwind-calc";
import type { Config } from "tailwindcss";

const calc = (value: number) =>
  `calc(${value} * clamp(0px,100vw,1440px) / var(--width-base))`;

export default {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      container: {
        center: true, // Centra automáticamente el contenedor
        padding: "1rem", // Agrega un padding predeterminado
        screens: {
          sm: "100%", // Ancho máximo para pantallas pequeñas
          md: calc(768), // Ancho máximo para pantallas medianas
          lg: calc(1024), // Ancho máximo para pantallas grandes
          xl: calc(1280), // Ancho máximo para pantallas extra grandes
          "2xl": calc(1440), // Ancho máximo para pantallas muy grandes
        },
      },
      fontSize: {
        sm: calc(14),
        base: calc(16),
        lg: calc(18),
        xl: calc(20),
        "2xl": calc(22),
        "3xl": calc(28),
        "4xl": calc(32),
        "5xl": calc(35),
        "6xl": calc(42),
        "7xl": calc(45),
        "8xl": calc(48),
        "9xl": calc(66),
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        white: "#FFFFFF",
        white2: "#FCFCFC",
        negro: "#424242",
        gris: "#CDCDCD",
        dorado: "#E0B046",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
        },
      },
      fontFamily: {
        WorkSans: ["WorkSans", "sans-serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [calcPlugin, require("tailwindcss-animate")],
} satisfies Config;
