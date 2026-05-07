/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: {
          50: '#fefdf8',
          100: '#fdfcf1',
          200: '#faf9e8',
          300: '#f8f6dd',
          400: '#f4f0c8',
          500: '#ede7b5',
          600: '#d4cfa0',
          700: '#a39d7c',
        },
        midnight: {
          50: '#f8f9fa',
          100: '#e8ecf1',
          200: '#cdd9e8',
          300: '#98a8c8',
          400: '#6b7fa3',
          500: '#4a5f8f',
          600: '#3a4a75',
          700: '#2a3659',
          800: '#1a1f3a',
          900: '#0f1219',
        },
        gold: {
          50: '#fef9f3',
          100: '#fef3e6',
          200: '#fde8cf',
          300: '#fbd7a8',
          400: '#f8bd70',
          500: '#f4a339',
          600: '#e67e1c',
          700: '#c45e0a',
          800: '#9a4607',
          900: '#7a3404',
        },
        emerald: {
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        display: ['Cinzel', 'serif'],
        body: ['Lora', 'serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
        'shimmer': 'shimmer 2s ease-in-out infinite',
        'ink-reveal': 'ink-reveal 1.5s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(244, 163, 57, 0.5)' },
          '50%': { boxShadow: '0 0 40px rgba(244, 163, 57, 0.8)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        'ink-reveal': {
          from: { opacity: 0, clipPath: 'inset(100% 0 0 0)' },
          to: { opacity: 1, clipPath: 'inset(0 0 0 0)' },
        },
      },
      boxShadow: {
        'glow': '0 0 20px rgba(244, 163, 57, 0.4)',
        'glow-lg': '0 0 40px rgba(244, 163, 57, 0.6)',
        'levitate': '0 20px 40px rgba(0, 0, 0, 0.3), 0 0 20px rgba(244, 163, 57, 0.3)',
      }
    },
  },
  plugins: [],
}
