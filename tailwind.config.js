/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#080D18',
        'surface-dark': '#101827',
        'surface-card': '#131F30',
        'surface-card-hover': '#18273E',
        'border-subtle': '#1E2D42',
        'border-glow': 'rgba(0, 217, 255, 0.25)',
        primary: {
          DEFAULT: '#4770FE',
          hover: '#385CD9',
          light: '#6F91FF',
          dark: '#2A4ECB',
        },
        cyan: {
          DEFAULT: '#00D9FF',
          glow: 'rgba(0, 217, 255, 0.4)',
          subtle: 'rgba(0, 217, 255, 0.1)',
        },
        traffic: {
          green: '#22C55E',
          amber: '#F59E0B',
          red: '#EF4444',
        },
        text: {
          primary: '#F8FAFC',
          secondary: '#94A3B8',
          muted: '#64748B',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Courier New', 'monospace'],
      },
      boxShadow: {
        'glow-cyan': '0 0 20px -3px rgba(0, 217, 255, 0.25)',
        'glow-cyan-sm': '0 0 10px -2px rgba(0, 217, 255, 0.3)',
        'glow-blue': '0 0 20px -3px rgba(71, 112, 254, 0.3)',
        'card-subtle': '0 4px 20px -2px rgba(0, 0, 0, 0.5)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'radar-sweep': 'radarSweep 4s linear infinite',
      },
      keyframes: {
        radarSweep: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
    },
  },
  plugins: [],
};
