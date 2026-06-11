import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        estate: {
          ink: '#06233A',
          navy: '#083754',
          charcoal: '#243342',
          slate: '#5E7182',
          mist: '#EAF8F4',
          pearl: '#FCFFF9',
          ivory: '#F7FBF2',
          bronze: '#159A9C',
          gold: '#F7C75F',
          copper: '#FF8A5B',
          sage: '#7AC7A9',
          blush: '#FFE1D2',
          sky: '#D9F4FF',
        },
      },
      boxShadow: {
        premium: '0 26px 76px rgba(6, 35, 58, 0.14)',
        glow: '0 18px 50px rgba(247, 199, 95, 0.28)',
      },
      backgroundImage: {
        'estate-grid':
          'linear-gradient(rgba(21,154,156,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(21,154,156,0.09) 1px, transparent 1px)',
        'hero-sheen':
          'radial-gradient(circle at 12% 6%, rgba(247,199,95,0.28), transparent 28%), radial-gradient(circle at 86% 8%, rgba(122,199,169,0.20), transparent 25%), linear-gradient(135deg, #06233A 0%, #083754 55%, #0B5D72 100%)',
        'brand-paper':
          'radial-gradient(circle at 12% 8%, rgba(217,244,255,0.58), transparent 28%), radial-gradient(circle at 88% 4%, rgba(255,225,210,0.52), transparent 24%), linear-gradient(180deg, #FCFFF9 0%, #EAF8F4 100%)',
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      borderRadius: {
        button: '999px',
      },
    },
  },
  plugins: [],
};

export default config;
