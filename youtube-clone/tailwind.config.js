/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        youtube: {
          red: '#ff0000',
          dark: '#0f0f0f',
          darkGray: '#212121',
          lightGray: '#f9f9f9',
        }
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}