/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#f4efe7",
        ink: "#1f2937",
        coral: "#de6b48",
        pine: "#2f5d50",
        sand: "#e4cfa1",
        mist: "#dbe7e4",
      },
      fontFamily: {
        display: ["Georgia", "serif"],
        body: ["Segoe UI", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 30px rgba(31, 41, 55, 0.08)",
      },
    },
  },
  plugins: [],
};
