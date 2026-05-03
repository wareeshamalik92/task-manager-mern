/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#6366F1",
        primaryDark: "#4F46E5",
        accent: "#EC4899",
        glassLight: "rgba(255,255,255,0.08)"
      },
      boxShadow: {
        glass: "0 10px 40px rgba(15,23,42,0.6)"
      }
    }
  },
  plugins: []
};