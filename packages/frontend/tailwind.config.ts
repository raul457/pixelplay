import type { Config } from 'tailwindcss'
import animate from 'tailwindcss-animate'

const config: Config = {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: { '2xl': '1400px' },
    },
    extend: {
      colors: {
        // PixelArena palette
        arcade: {
          orange: '#FF6B35',
          navy: '#1A1A2E',
          cyan: '#00D9FF',
          bg: '#0D0D1A',
          card: '#12122A',
          border: '#1E1E3F',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      fontFamily: {
        display: ['"Press Start 2P"', 'cursive'],
        body: ['Rajdhani', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        'led-pulse': {
          '0%, 100%': { boxShadow: '0 0 8px #FF6B35, 0 0 20px #FF6B35' },
          '50%': { boxShadow: '0 0 20px #FF6B35, 0 0 40px #FF6B35, 0 0 60px #FF6B35' },
        },
        'neon-pulse': {
          '0%, 100%': { textShadow: '0 0 10px #00D9FF, 0 0 20px #00D9FF' },
          '50%': { textShadow: '0 0 20px #00D9FF, 0 0 40px #00D9FF, 0 0 80px #00D9FF' },
        },
        glitch: {
          '0%, 100%': { transform: 'translate(0)', clipPath: 'inset(0 0 0 0)' },
          '10%': { transform: 'translate(-2px, 2px)', clipPath: 'inset(10% 0 60% 0)' },
          '20%': { transform: 'translate(2px, -2px)', clipPath: 'inset(60% 0 10% 0)' },
          '30%': { transform: 'translate(0)', clipPath: 'inset(0 0 0 0)' },
          '40%': { transform: 'translate(3px, 1px)', clipPath: 'inset(30% 0 40% 0)' },
          '50%': { transform: 'translate(-1px, -3px)', clipPath: 'inset(0 0 0 0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        'gradient-x': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'counter-up': {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'led-pulse': 'led-pulse 2s ease-in-out infinite',
        'neon-pulse': 'neon-pulse 2s ease-in-out infinite',
        glitch: 'glitch 3s ease-in-out infinite',
        float: 'float 4s ease-in-out infinite',
        scanline: 'scanline 8s linear infinite',
        'gradient-x': 'gradient-x 4s ease infinite',
        'counter-up': 'counter-up 0.5s ease-out',
      },
      backgroundSize: {
        '300%': '300%',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [animate],
}

export default config
