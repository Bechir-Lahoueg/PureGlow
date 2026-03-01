/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        beige: {
          50: '#fdfcfb',
          100: '#f8f5f0',
          200: '#f3ebe1',
          300: '#ebe0d2',
          400: '#e3d5c3',
          500: '#d4c4b0',
        },
        sage: {
          50: '#f5f7f5',
          100: '#e8ede8',
          200: '#d4dfd4',
          300: '#b8cbb8',
          400: '#9bb69b',
          500: '#7ea17e',
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
