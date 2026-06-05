import type { Config } from 'tailwindcss'

export default {
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './app.vue',
    './error.vue',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#111111',
        paper: '#ffffff',
        'paper-dark': '#f5f5f5',
        rust: '#cc1a1a',
        'rust-dark': '#a01212',
        gold: '#cc1a1a',
        'gold-light': '#a01212',
        forest: '#111111',
        muted: '#555555',
        rule: '#dddddd',
        'text-primary': '#111111',
        'border': '#dddddd',
        'medium-gray': '#e5e5e5',
        'light-gray': '#f5f5f5',
        'dark-gray': '#555555',
      },
      fontFamily: {
        serif: ['Source Serif 4', 'Georgia', 'serif'],
        display: ['Playfair Display', 'serif'],
        condensed: ['Barlow Condensed', 'sans-serif'],
      },
      backgroundImage: {
        noise: "url(\"data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.025'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
} satisfies Config
