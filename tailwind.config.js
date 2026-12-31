/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          light: '#F8FAFC', // Slate 50
          dark: '#0F172A',  // Slate 900
        },
        surface: {
          light: '#FFFFFF',
          dark: '#1E293B',  // Slate 800
        },
        surfaceVariant: {
          light: '#F1F5F9', // Slate 100
          dark: '#334155',  // Slate 700
        },
        primary: {
          DEFAULT: '#6366F1', // Indigo 500
          hover: '#4F46E5',   // Indigo 600
          light: '#EEF2FF',   // Indigo 50
          dark: '#4338CA',    // Indigo 700
        },
        secondary: {
          DEFAULT: '#06B6D4', // Cyan 500
          hover: '#0891B2',   // Cyan 600
          light: '#ECFEFF',   // Cyan 50
          dark: '#0E7490',    // Cyan 700
        },
        accent: {
          DEFAULT: '#10B981', // Emerald 500
          hover: '#059669',   // Emerald 600
          light: '#ECFDF5',   // Emerald 50
          dark: '#047857',    // Emerald 700
        },
        warning: '#F59E0B',   // Amber 500
        danger: '#EF4444',    // Red 500
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.08)',
        'glass-dark': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'glow-primary': '0 0 25px -5px rgba(99, 102, 241, 0.4)',
        'glow-secondary': '0 0 25px -5px rgba(6, 182, 212, 0.4)',
        'glow-accent': '0 0 25px -5px rgba(16, 185, 129, 0.4)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
