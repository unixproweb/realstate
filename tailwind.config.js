/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F3EEE5',
        paper: '#FAF8F4',
        charcoal: { DEFAULT: '#1B1A18', soft: '#2A2825', mute: '#6B665E' },
        sand: { DEFAULT: '#D8CAB2', deep: '#BFAE92' },
        bronze: { DEFAULT: '#94744F', light: '#B8976E' },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { label: '0.22em' },
      transitionTimingFunction: { lux: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    },
  },
  plugins: [],
}
