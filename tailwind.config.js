/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        field: 'var(--field)',
        'field-deep': 'var(--field-deep)',
        'field-raise': 'var(--field-raise)',
        stock: 'var(--stock)',
        'stock-dim': 'var(--stock-dim)',
        ink: 'var(--ink)',
        'ink-soft': 'var(--ink-soft)',
        lanyard: 'var(--lanyard)',
        mist: 'var(--mist)',
        line: 'var(--line)',
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        page: '1280px',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
