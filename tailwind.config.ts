import type { Config } from 'tailwindcss'

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        night: {
          50: '#f0f0f5',
          100: '#e0e0eb',
          200: '#c0c0d6',
          300: '#9090bb',
          400: '#6060a0',
          500: '#3d3d7a',
          600: '#2a2a5e',
          700: '#1e1b4b',
          800: '#141233',
          900: '#0f0e17',
          950: '#07060d',
        },
      },
      animation: {
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 3s linear infinite',
      },
    },
  },
  plugins: [],
} satisfies Config
