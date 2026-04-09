/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        salsa: {
          red: '#C0392B',
          'red-dark': '#922B21',
          gold: '#E8A838',
          'gold-light': '#F5C842',
          cream: '#FAF7F2',
          charcoal: '#1A1A1A',
          dark: '#2D2D2D',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
