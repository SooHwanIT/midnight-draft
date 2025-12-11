/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#09090b', // Zinc-950
          secondary: '#18181b', // Zinc-900
          hover: '#27272a', // Zinc-800
        },
        primary: {
          DEFAULT: '#6366f1', // Indigo-500
          glow: 'rgba(99, 102, 241, 0.15)',
        },
        text: {
          main: '#e4e4e7', // Zinc-200
          muted: '#a1a1aa', // Zinc-400
        },
        border: '#27272a',
      },
      fontFamily: {
        sans: [
          'Pretendard', 
          '-apple-system', 
          'BlinkMacSystemFont', 
          'Segoe UI', 
          'Roboto', 
          'sans-serif'
        ],
      },
    },
  },
  plugins: [],
}