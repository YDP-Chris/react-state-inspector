/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'react-blue': '#61DAFB',
        'react-dark': '#20232A',
      }
    },
  },
  plugins: [],
}