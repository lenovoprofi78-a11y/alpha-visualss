/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#060608',
          900: '#0A0A0D',
          850: '#0E0E13',
          800: '#131319',
          700: '#1B1B23',
          600: '#26262F',
        },
        accent: {
          DEFAULT: '#2E9BFF',
          soft: '#6FB8FF',
          dim: '#0E5CB8',
        },
      },
      fontFamily: {
        display: ['Unbounded', 'Manrope', 'sans-serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        '8xl': '88rem',
      },
    },
  },
  plugins: [],
};
