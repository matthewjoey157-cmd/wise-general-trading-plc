/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#f0f5fa',
          100: '#dce8f3',
          200: '#bdd3e8',
          300: '#8fb3d6',
          400: '#5c8dbe',
          500: '#3a6fa4',
          600: '#2b5680',
          700: '#234566',
          800: '#1c3752',
          900: '#12263a',
          950: '#0b1a29',
        },
        sage: {
          50: '#fdf6ed',
          100: '#faead1',
          200: '#f4d0a3',
          300: '#edaf6c',
          400: '#e08a3c',
          500: '#b36115',
          600: '#8f4c0e',
        },
        neutralbg: '#f5f7fa',
      },
      maxWidth: {
        '8xl': '88rem',
      },
    },
  },
  plugins: [],
};
