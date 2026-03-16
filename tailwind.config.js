/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#FF441F',
        'surface-dark': '#1A1F36',
      },
    },
  },
  plugins: [],
}
