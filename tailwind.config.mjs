/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#ffd21d',
          light: '#ffe766',
          dark: '#e6bd00',
          subtle: '#fff4cc',
        },
        foreground: '#000000',
        background: {
          DEFAULT: '#ffffff',
          secondary: '#f5f5f5',
          tertiary: '#fafafa',
        },
        border: {
          DEFAULT: '#e0e0e0',
          strong: '#c0c0c0',
        },
        muted: {
          DEFAULT: '#6b6b6b',
          foreground: '#9e9e9e',
        },
        success: '#22c55e',
        error: '#ef4444',
        warning: '#f59e0b',
        info: '#3b82f6',
        accent: '#1d4ed8',
        secondary: '#2d2d2d',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        display: ['Manrope', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Courier New', 'monospace'],
      },
      fontSize: {
        'display': ['4.5rem', { lineHeight: '1.11', fontWeight: '800' }],
        'h1': ['3.5rem', { lineHeight: '1.14', fontWeight: '700' }],
        'h2': ['2.5rem', { lineHeight: '1.2', fontWeight: '700' }],
        'h3': ['2rem', { lineHeight: '1.25', fontWeight: '600' }],
        'h4': ['1.5rem', { lineHeight: '1.33', fontWeight: '600' }],
        'h5': ['1.25rem', { lineHeight: '1.4', fontWeight: '600' }],
        'h6': ['1.125rem', { lineHeight: '1.33', fontWeight: '600' }],
        'body-lg': ['1.125rem', { lineHeight: '1.56' }],
        'body': ['1rem', { lineHeight: '1.5' }],
        'body-sm': ['0.875rem', { lineHeight: '1.43' }],
        'caption': ['0.75rem', { lineHeight: '1.33' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
      },
      maxWidth: {
        'container': '1200px',
      },
      letterSpacing: {
        'tight': '-0.02em',
        'wide': '0.02em',
        'wider': '0.5px',
      },
    },
  },
  plugins: [],
};
