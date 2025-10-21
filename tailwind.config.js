const colors = require('tailwindcss/colors');

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'media',
  content: [
    './src/**/*.{js,jsx,ts,tsx,md,mdx}',
    './public/**/*.html'
  ],
  theme: {
    container: {
      center: true,
      padding: '1rem',
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1440px'
      }
    },
    extend: {
      colors: {
        brand: {
          DEFAULT: '#1b1b1b',
          foreground: '#ffffff'
        },
        hc: {
          bg: '#0a0a0a',
          fg: '#f5f5f5',
          primary: '#0061FF',
          primaryFg: '#ffffff',
          secondary: '#0E7C7B',
          accent: '#D97706',
          danger: '#B91C1C',
          success: '#15803D',
          warning: '#B45309'
        }
      },
      fontSize: {
        xs: ['0.8125rem', { lineHeight: '1.5' }],
        sm: ['0.9375rem', { lineHeight: '1.6' }],
        base: ['1rem', { lineHeight: '1.7' }],
        lg: ['1.125rem', { lineHeight: '1.7' }],
        xl: ['1.25rem', { lineHeight: '1.7' }],
        '2xl': ['1.5rem', { lineHeight: '1.3' }],
        '3xl': ['1.875rem', { lineHeight: '1.25' }],
        '4xl': ['2.25rem', { lineHeight: '1.2' }]
      },
      screens: {
        xs: '480px'
      }
    }
  },
  plugins: []
};
