/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    fontFamily: {
      inter: ['Inter', 'system-ui', 'sans-serif'],
    },
    borderRadius: {
      sm: '8px',
      md: '12px',
      lg: '16px',
      xl: '20px',
      '2xl': '24px',
    },
    boxShadow: {
      sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
      md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    },
    colors: {
      background: 'var(--background)',
      foreground: 'var(--foreground)',
      card: 'var(--card)',
      border: 'var(--border)',
      primary: 'var(--primary)',
      secondary: 'var(--secondary)',
      accent: 'var(--accent)',
      surface: 'var(--surface)',
      muted: 'var(--muted)',
      'muted-hover': 'var(--muted-hover)',
      success: {
        DEFAULT: 'var(--success)',
        dark: 'var(--success-dark)',
      },
      warning: {
        DEFAULT: 'var(--warning)',
        dark: 'var(--warning-dark)',
      },
      error: {
        DEFAULT: 'var(--error)',
        dark: 'var(--error-dark)',
      },
      info: {
        DEFAULT: 'var(--info)',
        dark: 'var(--info-dark)',
      },
      cta: 'var(--cta)',
    },
  },
  plugins: [],
}