/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primaryBlue: {
          DEFAULT: '#0066CC',
          light: '#3385FF',
          dark: '#004C99',
          accent: '#E6F0FF',
        },
        darkBg: '#0C0C0C',
        cardDark: '#161616',
        textDark: '#D7E2EA',
        
        lightBg: '#F8FAFC',
        cardLight: '#FFFFFF',
        textLight: '#0F172A',
      },
      fontFamily: {
        sans: ['Kanit', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
