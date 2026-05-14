/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#030B18',
          surface: '#0A1628',
          elevated: '#0F1E35',
          card: '#152240',
        },
        primary: {
          DEFAULT: '#3B82F6',
          dark: '#2563EB',
          light: '#60A5FA',
          glow: 'rgba(59,130,246,0.4)',
        },
        cyan: {
          DEFAULT: '#0EA5E9',
          glow: 'rgba(14,165,233,0.4)',
        },
        violet: {
          DEFAULT: '#8B5CF6',
          glow: 'rgba(139,92,246,0.4)',
        },
        amber: {
          DEFAULT: '#F59E0B',
          glow: 'rgba(245,158,11,0.4)',
        },
        border: {
          DEFAULT: 'rgba(59,130,246,0.18)',
          bright: 'rgba(59,130,246,0.45)',
        },
        text: {
          primary: '#F0F6FF',
          secondary: '#94A3B8',
          muted: '#475569',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'cyber-grid': 'linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px), linear-gradient(to right, rgba(59,130,246,0.04) 1px, transparent 1px)',
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(135deg, #030B18 0%, #0A1628 50%, #030f22 100%)',
      },
      backgroundSize: {
        'grid': '40px 40px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'spin-slow': 'spin 8s linear infinite',
        'slide-in-right': 'slide-in-right 0.6s ease-out',
        'slide-in-left': 'slide-in-left 0.6s ease-out',
        'fade-up': 'fade-up 0.7s ease-out',
        'border-glow': 'border-glow 3s ease-in-out infinite alternate',
        'particle-float': 'particle-float 8s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 10px rgba(59,130,246,0.2), 0 0 20px rgba(59,130,246,0.1)' },
          '50%': { boxShadow: '0 0 20px rgba(59,130,246,0.5), 0 0 40px rgba(59,130,246,0.2), 0 0 60px rgba(59,130,246,0.1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        'slide-in-right': {
          '0%': { transform: 'translateX(60px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        'slide-in-left': {
          '0%': { transform: 'translateX(-60px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        'fade-up': {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'border-glow': {
          '0%': { borderColor: 'rgba(59,130,246,0.2)' },
          '100%': { borderColor: 'rgba(59,130,246,0.6)' },
        },
        'particle-float': {
          '0%, 100%': { transform: 'translate(0, 0) rotate(0deg)', opacity: '0.3' },
          '33%': { transform: 'translate(30px, -30px) rotate(120deg)', opacity: '0.8' },
          '66%': { transform: 'translate(-20px, 20px) rotate(240deg)', opacity: '0.5' },
        },
      },
      boxShadow: {
        'glow': '0 0 20px rgba(59,130,246,0.3)',
        'glow-lg': '0 0 40px rgba(59,130,246,0.3), 0 0 80px rgba(59,130,246,0.1)',
        'glow-cyan': '0 0 20px rgba(14,165,233,0.3)',
        'glow-violet': '0 0 20px rgba(139,92,246,0.3)',
        'card': '0 4px 24px rgba(0,0,0,0.4)',
        'card-hover': '0 8px 40px rgba(0,0,0,0.6), 0 0 20px rgba(59,130,246,0.2)',
      },
    },
  },
  plugins: [],
}
