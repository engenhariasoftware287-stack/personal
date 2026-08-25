import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  theme: {
    extend: {
      colors: {
        neon: {
          DEFAULT: '#b3ff00',
          dark: '#99cc00',
        },
        'bg-dark': '#121212',
        'bg-card': '#1a1a1a',
        apex: {
          black: '#111111',
          dark: '#181818',
          gray: '#a3a3a3',
          green: '#84cc16',
          greenHover: '#65a30d',
          navy: '#233142',
          orange: '#f2683a',
          bg: '#f8f9fa',
          border: '#e2e8f0',
          textPrimary: '#1e293b',
          textSecondary: '#64748b'
        },
        'ep-black': '#121316',
        'ep-dark-gray': '#1e2125',
        'ep-light-gray': '#2a2d32',
        'ep-gold': '#ceb681',
        'ep-text-light': '#e5e7eb',
        'ep-text-muted': '#9ca3af',
        brand: {
          dark: '#1a1a1a',
          darker: '#111111',
          green: '#84cc16',
          greenHover: '#65a30d',
          gray: '#9ca3af'
        }
      },
      fontFamily: {
        sans: ['Montserrat', 'Inter', 'sans-serif'],
        montserrat: ['Montserrat', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
    },
  },
}
