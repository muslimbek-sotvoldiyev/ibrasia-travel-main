/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ink: "#0a1624",
        night: "#0f2236",
        lapis: "#1b4b8a",
        turq: "#17b3a8",
        gold: "#e0a83c",
        sand: "#f7f0e3",
        clay: "#c9573f",
        // tema tokenlari (src/index.css dagi CSS o'zgaruvchilari)
        page: "rgb(var(--page) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        fg: "rgb(var(--fg) / <alpha-value>)",
        chip: "rgb(var(--chip) / <alpha-value>)",
      },
      fontFamily: {
        display: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"Manrope"', "system-ui", "sans-serif"],
      },
      keyframes: {
        kenburns: {
          "0%": { transform: "scale(1.02)" },
          "100%": { transform: "scale(1.14) translate(-1.2%, -1%)" },
        },
        marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
        floaty: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-8px)" } },
      },
      animation: {
        kenburns: "kenburns 14s ease-out forwards",
        marquee: "marquee 40s linear infinite",
        floaty: "floaty 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
