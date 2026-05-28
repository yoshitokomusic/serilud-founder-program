/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#151515",
        graphite: "#292827",
        slate: "#1b2430",
        deep: "#183a34",
        bone: "#f2efe8",
        linen: "#f7f3ec",
        brass: "#9b7a4a",
      },
      boxShadow: {
        soft: "0 22px 70px rgba(21, 21, 21, 0.10)",
      },
    },
  },
  plugins: [],
};
