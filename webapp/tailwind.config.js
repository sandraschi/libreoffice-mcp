/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"DM Mono"', 'monospace'],
        body: ['"IBM Plex Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        ink: {
          950: '#080a0f',
          900: '#0d1117',
          800: '#161b22',
          700: '#21262d',
          600: '#30363d',
          500: '#484f58',
        },
        amber: {
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
        },
        acid: '#aaff00',
      },
      // The border greys are too dark to read as text (2:1 on ink-950); these reach 5:1 or more.
      textColor: { ink: { 500: '#9aa4af', 600: '#838d98' } },
      placeholderColor: { ink: { 600: '#838d98' } },
    },
  },
  plugins: [],
}
