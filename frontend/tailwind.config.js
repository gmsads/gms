/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0F5298',
          light: '#1565B8',
          dark: '#0B3E78',
        },
        secondary: '#1565B8',
        brand: {
          indigo: '#0E56A8',
          royal: '#0E69BD',
          azure: '#137BC3',
          sky: '#FACC15',
        },
        gold: {
          DEFAULT: '#D99B06',
          light: '#FACC15',
          dark: '#B47D00',
          muted: 'rgba(245, 184, 46, 0.16)',
        },
        ivory: {
          DEFAULT: '#F6F9FC',
          dark: '#E9F0F8',
        },
        surface: '#FFFFFF',
        ink: {
          DEFAULT: '#0F294A',
          muted: '#4A6280',
        },
        border: '#D8E4F3',
      },
      fontFamily: {
        heading: ['Manrope', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      backgroundImage: {
        'gms-gradient': 'linear-gradient(135deg, #1552A4 0%, #0E69BD 52%, #137BC3 100%)',
        'gms-gradient-hover': 'linear-gradient(135deg, #10438A 0%, #0B58A2 52%, #0F67A6 100%)',
        'gms-dark-gradient': 'linear-gradient(135deg, #0D448A 0%, #125BB0 50%, #0E74C4 100%)',
        'gold-gradient': 'linear-gradient(135deg, #F59E0B 0%, #FBBF24 52%, #FDE047 100%)',
        'gold-gradient-hover': 'linear-gradient(135deg, #D97706 0%, #F59E0B 52%, #FBBF24 100%)',
      },
      boxShadow: {
        'editorial': '0 10px 28px -8px rgba(14, 86, 168, 0.10)',
        'editorial-lg': '0 20px 48px -12px rgba(14, 86, 168, 0.18)',
        'gold-glow': '0 10px 26px -6px rgba(245, 184, 46, 0.45)',
      }
    },
  },
  plugins: [],
}
