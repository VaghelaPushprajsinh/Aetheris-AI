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
          950: '#040507',
          900: '#07090e',
          850: '#0d1118',
          800: '#131823',
          750: '#1a2232',
          700: '#232d42',
          border: '#1e293b',
          borderLight: '#334155',
        },
        neural: {
          cyan: '#38bdf8',
          indigo: '#6366f1',
          emerald: '#10b981',
          amber: '#f59e0b',
          rose: '#f43f5e',
          violet: '#8b5cf6',
        }
      },
      fontFamily: {
        heading: ['Space Grotesk', 'Plus Jakarta Sans', 'sans-serif'],
        body: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'glow-cyan': '0 0 25px -4px rgba(56, 189, 248, 0.25)',
        'glow-indigo': '0 0 30px -5px rgba(99, 102, 241, 0.3)',
        'glow-emerald': '0 0 25px -4px rgba(16, 185, 129, 0.25)',
        'glass-card': '0 20px 40px -15px rgba(0, 0, 0, 0.7)',
        'composer': '0 -4px 30px 0 rgba(0, 0, 0, 0.4)',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 20s linear infinite',
        'float': 'float 4s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'pulse-orb': 'pulseOrb 3s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseOrb: {
          '0%': { transform: 'scale(0.95)', opacity: '0.8', boxShadow: '0 0 20px rgba(56, 189, 248, 0.4)' },
          '100%': { transform: 'scale(1.08)', opacity: '1', boxShadow: '0 0 50px rgba(99, 102, 241, 0.7)' },
        }
      }
    },
  },
  plugins: [],
}
