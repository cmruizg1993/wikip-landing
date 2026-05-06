/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand': {
          'electric-blue': '#004385', // Azul Eléctrico: R: 0 G: 67 B: 133
          'sky': '#63B2E5', // Celeste: R: 99 G: 178 B: 229
        }
      },
      animation: {
        'count-up': 'count-up 2s ease-out forwards',
        'fade-in-up': 'fade-in-up 0.3s ease-out forwards',
        'pulse-slow': 'pulse 3s infinite',
        'bounce': 'bounce 1s infinite',
      },
      keyframes: {
        'count-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(30px) scale(0.9)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        }
      }
    },
  },
  plugins: [],
};
