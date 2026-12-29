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
          50: '#f2f7f3',
          100: '#e0ebe3',
          200: '#c2d7c9',
          300: '#97b9a3',
          400: '#6a9779',
          500: '#4b7a5c',
          600: '#38614a',
          700: '#2e4e3c',
          800: '#273f32',
          900: '#122719',
          950: '#0a1a10',
        },
        sage: {
          50: '#f4f6f5',
          100: '#e8ebe9',
          200: '#cfd6d1',
          300: '#a9b5ae',
          400: '#828f87',
          500: '#5A6B62',
          600: '#46524b',
        },
        neutralbg: '#f6f7f5',
      },
      maxWidth: {
        '8xl': '88rem',
      },
    },
  },
  plugins: [],
};
