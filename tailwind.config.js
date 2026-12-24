// Lets utilities such as bg-field/90 work with the CSS variables.
const alpha = (name) => `color-mix(in srgb, var(${name}) calc(<alpha-value> * 100%), transparent)`;

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        field: alpha('--field'),
        'field-deep': alpha('--field-deep'),
        'field-raise': alpha('--field-raise'),
        stock: alpha('--stock'),
        'stock-dim': alpha('--stock-dim'),
        ink: alpha('--ink'),
        lanyard: alpha('--lanyard'),
        mist: alpha('--mist'),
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
