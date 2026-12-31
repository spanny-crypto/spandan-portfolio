/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./components/**/*.{js,ts,jsx,tsx,mdx}', './app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F3EEE4',
        'paper-deep': '#E9E2D3',
        ink: '#14110F',
        'ink-soft': '#2A2622',
        muted: '#665F55',
        line: '#D6CDBB',
        ember: '#B8391A',
        verified: '#1F6B45',
        amber: '#8A5A00',
      },
      fontFamily: {
        display: ['Fraunces', 'Iowan Old Style', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
