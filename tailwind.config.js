/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        brandCream: "#F9E7B2",
        brandRed: "#D34E4E",
      },
    },
  },
  plugins: [],
}
