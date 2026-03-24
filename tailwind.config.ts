import { type Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ["'Instrument Serif'", 'serif'],
        body: ["'Barlow'", 'sans-serif'],
      },
      colors: {
        background: 'hsl(0, 0%, 0%)',
        foreground: 'hsl(0, 0%, 100%)',
        primary: 'hsl(0, 0%, 100%)',
        'primary-foreground': 'hsl(0, 0%, 0%)',
        muted: 'rgba(255, 255, 255, 0.08)',
        'muted-foreground': 'rgba(255, 255, 255, 0.6)',
        border: 'rgba(255, 255, 255, 0.12)',
      },
      borderRadius: {
        full: '9999px',
      },
    },
  },
  plugins: [],
} satisfies Config;
