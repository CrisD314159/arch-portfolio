/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./pages/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: '#D4AF37', // soft gold
      },
      fontFamily: {
        // Primary fonts: Montserrat and Lato, fallback to system sans-serif
        sans: ['Montserrat', 'Lato', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
