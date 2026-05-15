/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'oxford-blue': '#002147',
        'obsidian-dark': '#070A11',
        'obsidian-light': '#0F1522',
        'scholar-gold': '#E6BE65',
        'scholar-gold-bright': '#FDEEAA',
        'paper-white': '#F5F5F5',
        'award-red': '#FF3B5C',
        'design-black': '#000814',
        'innovation-teal': '#00E5FF',
        'glass-border': 'rgba(255, 255, 255, 0.08)',
        'glass-bg': 'rgba(255, 255, 255, 0.02)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        headings: ['"Inter Variable"', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
      },
      backgroundImage: {
        'premium-gradient': 'linear-gradient(135deg, #070A11 0%, #000814 100%)',
        'gold-glow': 'radial-gradient(circle, rgba(230,190,101,0.15) 0%, rgba(0,0,0,0) 70%)',
        'teal-glow': 'radial-gradient(circle, rgba(0,229,255,0.1) 0%, rgba(0,0,0,0) 70%)',
      },
      animation: {
        'blob': 'blob 7s infinite',
        'aurora': 'aurora 60s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' }
        },
        aurora: {
          from: { backgroundPosition: '50% 50%, 50% 50%' },
          to: { backgroundPosition: '350% 50%, 350% 50%' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    },
  },
  plugins: [],
}
