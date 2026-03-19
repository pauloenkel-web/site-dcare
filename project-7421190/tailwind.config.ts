import type { Config } from 'tailwindcss'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Jost', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
      },
      colors: {

        /* 🔸 Dourado/Marrom institucional do logo DCARE (cor principal) */
        primary: {
          50:  '#faf6f0',
          100: '#f0e6d4',
          200: '#e2ceab',
          300: '#d4b682',
          400: '#c6a060',
          500: '#B5935A',
          600: '#9a7c4a',
          700: '#7f653b',
          800: '#644f2d',
          900: '#4a3920',
        },

        /* 🔹 Verde institucional (cor de apoio) */
        secondary: {
          50:  '#eef5ec',
          100: '#d8e7d3',
          200: '#b8d4b0',
          300: '#97c18d',
          400: '#78a871',
          500: '#5f9657',
          600: '#4e7d48',
          700: '#3f653a',
          800: '#304d2c',
          900: '#22361f',
        },

        dcare: {
          gold: '#B5935A',
          green: '#78a871',
          cream: '#faf6f0',
          dark: '#3a2a1a',
        }

      },
    },
  },
  plugins: [],
} satisfies Config
