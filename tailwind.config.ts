import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        estate: {
          ink: '#08111f',
          navy: '#101c2f',
          charcoal: '#1e242b',
          slate: '#5e6673',
          mist: '#f4f1ec',
          pearl: '#fbfaf7',
          ivory: '#fffdf8',
          bronze: '#b98950',
          gold: '#d6b36a',
          copper: '#a7653d',
          sage: '#8b9b7f',
        },
      },
      boxShadow: {
        premium: '0 30px 90px rgba(8, 17, 31, 0.16)',
        glow: '0 18px 60px rgba(214, 179, 106, 0.24)',
      },
      backgroundImage: {
        'estate-grid':
          'linear-gradient(rgba(185,137,80,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(185,137,80,0.08) 1px, transparent 1px)',
        'hero-sheen':
          'radial-gradient(circle at 15% 10%, rgba(214,179,106,0.28), transparent 30%), radial-gradient(circle at 85% 0%, rgba(139,155,127,0.2), transparent 28%), linear-gradient(135deg, #08111f 0%, #101c2f 52%, #1e242b 100%)',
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
