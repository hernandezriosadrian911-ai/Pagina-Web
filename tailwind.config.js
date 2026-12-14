/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#080B10',
        navy: {
          DEFAULT: '#0D1B2A',
          light: '#13263B',
          lighter: '#1B3A5C',
        },
        electric: {
          DEFAULT: '#007BFF',
          dark: '#0052CC',
        },
        cyanx: {
          DEFAULT: '#00C8F0',
          soft: '#7FE3F8',
        },
        mist: '#F1F5F9',
      },
      fontFamily: {
        display: ['Sora', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
