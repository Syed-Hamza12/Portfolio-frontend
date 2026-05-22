/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        dark: 'var(--color-dark)',
        primary: 'var(--color-primary)',
      },
    },
  },
  plugins: [],
};

