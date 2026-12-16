import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#071C35',
          50: '#EEF3F8',
          100: '#D4E0ED',
          700: '#0D2E54',
          800: '#092342',
          900: '#071C35',
          950: '#041122',
        },
        ocean: {
          DEFAULT: '#0077B6',
          50: '#EDF7FC',
          100: '#D6EEF9',
          200: '#AEE0F4',
          500: '#008FD6',
          600: '#0077B6',
          700: '#005E91',
          800: '#00476F',
        },
        teal: {
          DEFAULT: '#00A896',
          50: '#ECFDF9',
          100: '#D0F9F0',
          500: '#00A896',
          600: '#008778',
          700: '#006B5F',
        },
        sunset: {
          DEFAULT: '#FF7849',
          50: '#FFF4EF',
          100: '#FFE5DA',
          400: '#FF9069',
          500: '#FF7849',
          600: '#E55A2B',
          700: '#C4451B',
        },
        gold: {
          DEFAULT: '#E59A1A',
          400: '#F5B02E',
          500: '#E59A1A',
          600: '#C47E0C',
        },
        warmwhite: '#FAFAF8',
        skyblue: '#EDF7FC',
        ink: '#172B4D',
        muted: '#64748B',
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'Manrope', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        editorial: ['Manrope', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 35px -10px rgba(7, 28, 53, 0.12)',
        elevated: '0 22px 50px -12px rgba(7, 28, 53, 0.18)',
        floating: '0 24px 60px -15px rgba(7, 28, 53, 0.24)',
      },
      backgroundImage: {
        'editorial-grid':
          'radial-gradient(rgba(7, 28, 53, 0.06) 1px, transparent 1px)',
      },
      backgroundSize: {
        'editorial-grid': '24px 24px',
      },
    },
  },
  plugins: [],
};

export default config;
