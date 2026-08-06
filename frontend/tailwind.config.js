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
          base: '#090b10',
          surface: '#0f131d',
          card: '#161b27',
          hover: '#1e2434',
          border: '#2a3347',
          subtle: '#3b4760',
        },
        glitter: {
          pink: '#f472b6',
          purple: '#c084fc',
          cyan: '#38bdf8',
          teal: '#2dd4bf',
          gold: '#fbbf24',
          rose: '#fb7185',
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
          low: '#10b981',
          medium: '#f59e0b',
          high: '#ef4444',
          critical: '#b91c1c',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Cascadia Code', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'teal-glow': '0 0 20px -3px rgba(45, 212, 191, 0.25)',
        'teal-glow-lg': '0 0 35px -5px rgba(45, 212, 191, 0.4)',
        'glitter-glow': '0 0 30px rgba(192, 132, 252, 0.35), 0 0 60px rgba(244, 114, 182, 0.2)',
        'glitter-teal': '0 0 30px rgba(45, 212, 191, 0.35), 0 0 60px rgba(168, 85, 247, 0.25)',
        'red-glow': '0 0 25px -3px rgba(239, 68, 68, 0.35)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        sparkle: {
          '0%, 100%': { opacity: 0.3, transform: 'scale(0.8)' },
          '50%': { opacity: 1, transform: 'scale(1.2) rotate(15deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: 0.6, filter: 'drop-shadow(0 0 15px rgba(45, 212, 191, 0.4))' },
          '50%': { opacity: 1, filter: 'drop-shadow(0 0 30px rgba(192, 132, 252, 0.8))' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        }
      },
      animation: {
        shimmer: 'shimmer 3s linear infinite',
        sparkle: 'sparkle 2.5s infinite ease-in-out',
        float: 'float 4s ease-in-out infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        scanline: 'scanline 2s linear infinite',
      }
    },
  },
  plugins: [],
}
