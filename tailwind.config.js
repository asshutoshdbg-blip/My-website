/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#155EEF',
          dark: '#0F4BD1',
        },
        navy: '#102A56',
        secondary: '#EAF2FF',
        main: '#F5F8FF',
        'text-primary': '#172B4D',
        'text-secondary': '#65758B',
      },
      fontFamily: {
        sans: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
