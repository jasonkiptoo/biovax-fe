/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF5F00',
        'primary-dark': '#E54E00',
        'primary-light': '#FF7A25',
        secondary: '#FFFFFF',
        background: '#F8FAFC',
        'dark-bg': '#1F2937',
        'card-bg': '#FFFFFF',
        accent: '#FF5F00',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

