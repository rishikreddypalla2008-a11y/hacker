/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          base: '#0b0d12',
          surface: '#131722',
          card: '#1a1f2c',
          hover: '#222838',
          border: '#2a3142',
          subtle: '#3b4459',
        },
        teal: {
          50: '#f0fdfa',
          100: '#ccfbf1',
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a',
          950: '#042f2e',
        },
        risk: {
          low: '#10b981',      // Emerald green
          medium: '#f59e0b',   // Amber
          high: '#ef4444',     // Red
          critical: '#b91c1c', // Crimson red
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Cascadia Code', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'teal-glow': '0 0 20px -3px rgba(45, 212, 191, 0.15)',
        'teal-glow-lg': '0 0 35px -5px rgba(45, 212, 191, 0.25)',
        'red-glow': '0 0 20px -3px rgba(239, 68, 68, 0.2)',
      }
    },
  },
  plugins: [],
}
