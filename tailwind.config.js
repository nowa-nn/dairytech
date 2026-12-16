/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Rubik', 'system-ui', 'sans-serif'],
        'logo-serif': ['"Libertinus Serif"', 'Georgia', 'serif'],
      },
      colors: {
        primary: {
          50: '#e6f1fa',
          100: '#cce3f5',
          500: '#005BA1',
          600: '#005BA1',
          700: '#00467D',
        },
        dairy: {
          50: '#e6f1fa',
          100: '#cce3f5',
          600: '#005BA1',
          700: '#005BA1',
          800: '#00467D',
        },
        meadow: {
          100: '#eef3b8',
          200: '#d9e282',
        },
      },
    },
  },
  plugins: [],
}
