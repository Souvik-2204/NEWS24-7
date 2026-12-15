/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        paper: {
          50: '#fbfcf9',
          100: '#f7f8f3',
          150: '#eef2e6',
          200: '#e4ead8',
          300: '#d7e0c8',
          400: '#b6c5a3',
          500: '#82956f',
          600: '#566355',
          700: '#35483a',
          800: '#1f362a',
          900: '#152c21',
        },
        sage: {
          50: '#f7f8f3',
          100: '#eef2e6',
          200: '#dce6cb',
          300: '#c2d4a5',
          400: '#9cb675',
          500: '#6e8749',
          600: '#546b34',
          700: '#3f5226',
          800: '#2d3b1b',
          900: '#152c21',
        },
        accent: {
          DEFAULT: '#152c21',
          forest: '#152c21',
          olive: '#5c723b',
          moss: '#485b2c',
          pistachio: '#d9e6c1',
          mist: '#eef2e6',
          dark: '#0f2018',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        cormorant: ['"Cormorant Garamond"', 'serif'],
        cinzel: ['"Cinzel"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'pulse-subtle': 'pulseSubtle 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        }
      }
    },
  },
  plugins: [],
}
