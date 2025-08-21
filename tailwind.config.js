/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF6F61', // A warm, inviting red/pink for kids
        secondary: '#6A5ACD', // A soft purple
        accent: '#FFD700', // A bright yellow for highlights
        background: '#F8F8F8', // Light background
        text: '#333333', // Dark text
        lightText: '#666666', // Lighter text
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'], // Modern, friendly font
        display: ['Fredoka One', 'cursive'], // Playful font for headlines
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(to right, #FFD700, #FF6F61)',
        'hero-gradient-alt': 'linear-gradient(to right, #6A5ACD, #FF6F61)',
      },
    },
  },
  plugins: [],
}