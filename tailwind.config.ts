import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        dungeon: {
          950: '#10130f',
          900: '#171c15',
          800: '#20271d',
          gold: '#b99a62',
          parchment: '#e3cc98',
          ink: '#eee8d9',
        },
      },
      fontFamily: {
        display: ['Georgia', 'serif'],
        interface: ['Arial', 'Helvetica', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
