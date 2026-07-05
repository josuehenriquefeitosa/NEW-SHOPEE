/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        shopee: {
          DEFAULT: '#EE4D2D', 
          light: '#FFF7ED',
          dark: '#D63B1D',
        },
        glass: {
          bg: 'rgba(255, 255, 255, 0.45)',
          border: 'rgba(255, 255, 255, 0.60)',
        },
        ui: {
          text: '#1E293B',
          muted: '#475569',
          base: '#F8FAFC',
          stroke: '#CBD5E1',
          darkbg: '#334155',
        }
      },
      backdropBlur: {
        xs: '4px',
        md: '12px',
      }
    },
  },
  plugins: [],
}