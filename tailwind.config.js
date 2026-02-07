/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx,js,jsx}", "./components/**/*.{ts,tsx,js,jsx}", "./pages/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      colors: {
        olive: {
          50: '#f7faf0',
          100: '#edf5e1',
          200: '#d7e7ba',
          300: '#b9cf7f',
          400: '#9bbf4b',
          500: '#7aa22a',
          600: '#5d7f20',
          700: '#43581a',
          800: '#2f3b12',
          900: '#182109'
        }
      }
    }
  },
  plugins: []
}