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
        // Plum-tinted grays so every legacy gray utility sits in the Dark Miami palette
        gray: {
          50: '#FDF6F9', 100: '#FBEFF4', 200: '#E6CBD8', 300: '#D3B1C3', 400: '#C19BB0',
          500: '#9A6F89', 600: '#6B3561', 700: '#552349', 800: '#46193C', 900: '#35122D', 950: '#250A1F',
        },
      },
      fontFamily: {
        display: ['"Big Shoulders Display Variable"', 'sans-serif'],
        sans: ['"Figtree Variable"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-in-out',
        'bounce': 'bounce 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [
    require('tailwindcss-animate'),
  ],
}