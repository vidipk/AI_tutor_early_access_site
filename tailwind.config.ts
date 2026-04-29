import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 20px 60px rgba(15, 23, 42, 0.12)',
        glow: '0 25px 80px rgba(59, 130, 246, 0.18)',
      },
      backgroundImage: {
        'hero-radial': 'radial-gradient(circle at top, rgba(96,165,250,0.28), transparent 36%), radial-gradient(circle at 20% 20%, rgba(125,211,252,0.18), transparent 25%), linear-gradient(180deg, #061225 0%, #0a1831 48%, #eef5ff 100%)',
      },
      animation: {
        'float-slow': 'float 11s ease-in-out infinite',
        'float-slower': 'float 15s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 6s ease-in-out infinite',
        'grid-shift': 'gridShift 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate3d(0px, 0px, 0px)' },
          '50%': { transform: 'translate3d(0px, -12px, 0px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '0.8' },
        },
        gridShift: {
          '0%': { backgroundPosition: '0 0, 0 0' },
          '100%': { backgroundPosition: '160px 120px, 0 0' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
