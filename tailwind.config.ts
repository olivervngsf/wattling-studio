import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#08070a",
        bone: "#f4f1ec",
        electric: "#5b6bff",
        magenta: "#ff3ea0",
        sodium: "#ffd24a",
      },
      fontFamily: {
        display: ['"Fraunces"', "ui-serif", "Georgia", "serif"],
        sans: ['"Inter"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        hairline: "0.32em",
      },
    },
  },
  plugins: [],
} satisfies Config;
