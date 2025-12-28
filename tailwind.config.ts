import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Premium color palette
        charcoal: {
          50: '#f6f6f7',
          100: '#e1e2e5',
          200: '#c4c6cc',
          300: '#9fa2ac',
          400: '#7b7f8c',
          500: '#626673',
          600: '#4d505a',
          700: '#3f424a',
          800: '#36383f',
          900: '#2b2d33',
          950: '#1a1b1f', // Primary background
        },
        gold: {
          50: '#fdfbf7',
          100: '#f9f4e8',
          200: '#f2e8d0',
          300: '#e8d7ad',
          400: '#ddc185',
          500: '#d4ab66', // Primary gold accent
          600: '#c89550',
          700: '#a77841',
          800: '#8a613a',
          900: '#715032',
          950: '#3e2918',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'gold-glow': '0 0 20px rgba(212, 171, 102, 0.3)',
        'gold-glow-lg': '0 0 40px rgba(212, 171, 102, 0.4)',
        'soft': '0 2px 8px rgba(0, 0, 0, 0.1)',
        'soft-lg': '0 4px 16px rgba(0, 0, 0, 0.15)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'glow': 'glow 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(212, 171, 102, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(212, 171, 102, 0.6)' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
