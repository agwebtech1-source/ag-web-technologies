/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ag: {
          navy: "#071A33",
          blue: "#0067C5",
          cyan: "#12BFE8",
          teal: "#00B8A9",
          soft: "#F5F8FC",
          text: "#0B172A",
          text2: "#526174",
          border: "#DCE5EE",
        },
      },
      fontFamily: {
        sans: ["Inter", "Segoe UI", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      boxShadow: {
        card: "0 10px 28px rgba(7, 26, 51, 0.06)",
      },
    },
  },
  plugins: [],
};
