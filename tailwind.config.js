/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'near-black': '#080808',
        forest: '#5B8C5A',
        sage: '#CFD186',
        orange: '#E75909',
        mauve: '#52414C',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      transitionDuration: {
        400: '400ms',
      },
    },
  },
  plugins: [],
}
