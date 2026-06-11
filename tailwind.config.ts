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
        ink: '#1a1208',
        paper: '#f5f0e8',
        'paper-dark': '#ede7d5',
        rust: '#c0392b',
        'rust-dark': '#96281b',
        gold: '#c9972b',
        'gold-light': '#e8c56a',
        forest: '#2d5a27',
        muted: '#7a6e5f',
        rule: '#bfb49e',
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
