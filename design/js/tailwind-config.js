/**
 * CLOTH — Shared Tailwind CSS Configuration
 */
window.tailwind = window.tailwind || {};
window.tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
      },
      colors: {
        cloth: {
          black: '#111111',
          charcoal: '#27272A',
          slate: '#3F3F46',
          muted: '#71717A',
          border: '#E4E4E7',
          surface: '#FAFAFA',
          stone: '#F4F3F0',
        },
      },
      letterSpacing: {
        brand: '0.32em',
        editorial: '0.14em',
      },
    },
  },
};
