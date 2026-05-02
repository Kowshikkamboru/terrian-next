/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./app/**/*.{js,jsx}', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)'],
        sans: ['var(--font-body)'],
      },
      boxShadow: {
        glow: '0 24px 80px rgba(16, 185, 129, 0.18)',
      },
      backgroundImage: {
        'radial-mesh': 'radial-gradient(circle at top, rgba(16,185,129,0.24), transparent 34%), radial-gradient(circle at 80% 20%, rgba(234,88,12,0.18), transparent 26%), radial-gradient(circle at 20% 80%, rgba(15,23,42,0.2), transparent 28%)',
      },
    },
  },
  plugins: [],
};
