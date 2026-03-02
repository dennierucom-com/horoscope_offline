/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Space Grotesk', 'sans-serif'],
      },
      colors: {
        primary: '#1A237E', // Midnight Primary
        midnight: {
          950: '#05071A',
          900: '#0A0E2E',
          800: '#131A4D',
          700: '#1A237E',
          200: '#C5CAE9',
        },
        accent: '#BF40BF', // Neon Electric Purple
      },
      borderRadius: {
        'm3': '12px',
      }
    },
  },
  plugins: [],
}
