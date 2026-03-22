module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        'luxury-gold': '#fbbf24', // Amber-400 as base
        'luxury-gold-hover': '#f59e0b', // Amber-500
        'midnight-blue': '#111827', // Gray-900
        'rich-black': '#000000',
        'deep-emerald': '#022c22', // Emerald-950
      },
      fontFamily: {
        sans: ['Product Sans', 'sans-serif'],
        serif: ['Merriweather', 'serif'],
      },
      borderRadius: {
        '3xl': '1.5rem',
      },
      boxShadow: {
        'gold': '0 0 0 1px rgba(251,191,36,0.20)',
        'dark-lg': '0 4px 30px rgba(0,0,0,0.6)',
      },
      transitionDuration: {
        'fast': '150ms',
        'base': '300ms',
        'slow': '500ms',
      },
      letterSpacing: {
        'brand': '0.3em',
        'luxury': '0.2em',
      },
    },
  },
  plugins: [],
};
