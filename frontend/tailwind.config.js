/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sky: {
          200: '#bae6fd',
        },
        lavender: {
          200: '#e9d5ff',
        },
        pink: {
          200: '#fbcfe8',
          300: '#f9a8d4',
          500: '#ec4899',
        }
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        pacifico: ['Pacifico', 'cursive'],
        dancing: ['"Dancing Script"', 'cursive'],
      }
    },
  },
  plugins: [],
}
