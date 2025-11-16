/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif','system-ui','-apple-system','Segoe UI','Roboto',
          'Helvetica Neue','Arial','Noto Sans',
          'Apple Color Emoji','Segoe UI Emoji','Segoe UI Symbol','Noto Color Emoji',
        ],
      },
      letterSpacing: { tightish: '-0.005em' },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
};
