/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'lafm-blue': '#4df0ff',
        'lafm-dark': '#020813',
      },
    },
  },
  plugins: [],
}