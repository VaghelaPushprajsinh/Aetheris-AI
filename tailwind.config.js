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
        navy: {
          deep: '#020B1C',
          dark: '#06152E',
          card: '#0A1C3B',
          cardLight: '#0E244B',
          border: '#152C54',
          borderLight: '#1E3E75',
        },
        electric: {
          blue: '#087CFF',
          royal: '#145DFF',
          glow: '#00C8FF',
        },
        gold: {
          accent: '#FFC928',
          hover: '#FFD54F',
          dark: '#D49E00',
        },
        soft: {
          gray: '#AAB4C3',
          muted: '#6C7D93',
          light: '#E2E8F0',
        }
      },
      fontFamily: {
        heading: ['Space Grotesk', 'Sora', 'sans-serif'],
        body: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'glow-blue': '0 0 25px -5px rgba(8, 124, 255, 0.4)',
        'glow-blue-lg': '0 0 50px -10px rgba(8, 124, 255, 0.5)',
        'glow-gold': '0 0 25px -5px rgba(255, 201, 40, 0.4)',
        'card-dark': '0 10px 30px -10px rgba(2, 11, 28, 0.8)',
        'inner-glow': 'inset 0 1px 1px 0 rgba(255, 255, 255, 0.1)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'diagonal-stripes': 'repeating-linear-gradient(45deg, rgba(8, 124, 255, 0.03) 0, rgba(8, 124, 255, 0.03) 1px, transparent 0, transparent 20px)',
        'grid-pattern': 'radial-gradient(rgba(8, 124, 255, 0.15) 1px, transparent 1px)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 3s infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2.5s infinite linear',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        }
      }
    },
  },
  plugins: [],
}
