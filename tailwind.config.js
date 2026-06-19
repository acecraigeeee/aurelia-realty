/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B1D3A',
          light: '#1A3358',
          dark: '#060F1E',
        },
        charcoal: '#2C3E50',
        gold: {
          DEFAULT: '#C9A96E',
          light: '#D4BC8A',
          dark: '#A88445',
        },
        beige: '#F5F0E8',
        cream: '#FAFAF8',
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        inter: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
