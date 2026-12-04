/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./components/**/*.html", "./pages/**/*.html"],
  theme: {
    extend: {
      colors: {
        ink: "#16181e",
        "ink-2": "#21242c",
        paper: "#f4f1ea",
        coral: "#ea634b",
        "coral-dark": "#cf4f39",
        "text-dark": "#1c1e24",
      },
      fontFamily: {
        display: ["Georgia", "serif"],
        sans: ["Arial", "sans-serif"],
      },
      keyframes: {
        marquee: { to: { transform: "translateX(-50%)" } },
        kenburns: { to: { transform: "scale(1.06)" } },
      },
      animation: {
        marquee: "marquee 35s linear infinite",
        kenburns: "kenburns 9s linear both",
      },
    },
  },
  plugins: [],
};
