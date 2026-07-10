/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1.25rem',
        sm: '1.5rem',
        lg: '2rem',
      },
      screens: {
        '2xl': '1200px',
      },
    },
    extend: {
      colors: {
        // Neutral graphite system — near-black, no blue cast.
        background: '#0A0A0B',
        surface: '#141416',
        card: '#141416',
        elevated: '#1C1C1F',
        // The single restrained accent ("1 detalhe"), used sparingly.
        primary: {
          DEFAULT: '#7C93C8',
          400: '#93A7D4',
          500: '#7C93C8',
          600: '#63799F',
          700: '#4E617F',
        },
        secondary: {
          DEFAULT: '#93A7D4',
          400: '#A9BADF',
          500: '#93A7D4',
          600: '#7C93C8',
        },
        muted: '#A1A1AA',
        subtle: '#71717A',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '7xl': ['4.5rem', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        '8xl': ['6rem', { lineHeight: '1.02', letterSpacing: '-0.035em' }],
      },
      maxWidth: {
        content: '1200px',
      },
      backgroundImage: {
        // Neutral, whisper-subtle — no colored neon.
        'grid-glow':
          'radial-gradient(60% 50% at 50% 0%, rgba(255,255,255,0.045) 0%, transparent 70%)',
        'brand-gradient': 'linear-gradient(180deg, #7C93C8 0%, #63799F 100%)',
        'card-glow':
          'radial-gradient(120% 120% at 0% 0%, rgba(255,255,255,0.035) 0%, transparent 45%)',
      },
      boxShadow: {
        // Depth from shadow, not glow.
        glow: '0 1px 0 0 rgba(255,255,255,0.04) inset, 0 24px 60px -28px rgba(0,0,0,0.85)',
        'glow-secondary': '0 24px 60px -28px rgba(0,0,0,0.85)',
        card: '0 1px 0 0 rgba(255,255,255,0.04) inset, 0 20px 50px -32px rgba(0,0,0,0.85)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
        float: 'float 6s ease-in-out infinite',
        'spin-slow': 'spin-slow 14s linear infinite',
      },
    },
  },
  plugins: [],
};
