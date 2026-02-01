/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brandCream: "#F9E7B2",
        brandRed: "#D34E4E",
        primary: "#E04F4F",
        secondary: "#1F2937",
        "background-light": "#FFFFFF",
        "background-dark": "#111827",
        "surface-light": "#F9FAFB",
        "surface-dark": "#1F2937",
        "border-light": "#E5E7EB",
        "border-dark": "#374151",
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        'glow': '0 0 40px -5px rgba(224, 79, 79, 0.15)',
      },
    },
  },
  plugins: [],
}
