/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'pm-dark': '#111412',
        'pm-ink': '#191C1A',
        'pm-wine': '#0E3B2E',
        'pm-berry': '#1D201E',
        'pm-rose': '#C89B54',
        'pm-gold': '#C89B54',
        'pm-gold-light': '#EFBE74',
        'pm-gold-deep': '#7C5816',
        'pm-sun': '#C89B54',
        'pm-ivory': '#F8FAF6',
        'pm-sand': '#E7E9E5',
        'pm-off-white': '#FFFFFF',
        'pm-coral': '#C89B54',
        'pm-coral-soft': '#FFEEDB',
        'pm-peach': '#F3F4F0',
        'pm-sage': '#E7E9E5',
        'pm-mint': '#EDEEEB',
        'pm-teal': '#00241A',
        'pm-sky': '#F3F4F0',
        'pm-lilac': '#E7E9E5',
        'pm-paper': '#FFFFFF',
      },
      fontFamily: {
        playfair: ['var(--font-pmm-display)', 'Georgia', 'serif'],
        montserrat: ['var(--font-pmm-sans)', 'Arial', 'sans-serif'],
        mono: ['var(--font-pmm-mono)', 'monospace'],
      },
      animation: {
        marquee: 'marquee 180s linear infinite',
        'marquee-slow': 'marquee var(--marquee-duration, 30s) linear infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.5s ease-in-out',
        glow: 'glow 2s ease-in-out infinite',
        float: 'float 8s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 5px #C89B54, 0 0 10px #C89B54' },
          '50%': { boxShadow: '0 0 20px #C89B54, 0 0 30px #C89B54' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
