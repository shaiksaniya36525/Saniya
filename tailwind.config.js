/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Manrope"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        bgPrimary: 'var(--bg-primary)',
        bgSecondary: 'var(--bg-secondary)',
        bgSurface: 'var(--bg-surface)',
        softLavender: 'var(--soft-lavender)',
        dustyRose: 'var(--dusty-rose)',
        royalPlum: 'var(--accent-primary)',
        deepPurple: 'var(--accent-deep)',
        champagneGold: 'var(--accent-gold)',
        textPrimary: 'var(--text-primary)',
        textSecondary: 'var(--text-secondary)',
        borderSubtle: 'var(--border-color)',
      },
      boxShadow: {
        editorial: 'var(--shadow-soft)',
        elevated: 'var(--shadow-elevated)',
      },
      transitionTimingFunction: {
        luxury: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
