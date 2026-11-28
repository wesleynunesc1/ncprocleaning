/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#F7FBFC',
          card: '#FFFFFF',
          subtle: '#EAF5F6',
          ice: '#DCEFF2',
          teal: '#237D86',
          tealHover: '#1B656D',
          tealSoft: '#65AEB6',
          navy: '#1C3543',
          navyMuted: '#2B4A5C',
          textSecondary: '#617581',
          border: '#DFE9EC',
          borderSubtle: '#EDF3F5',
        },
        navy: {
          950: '#091118',
          900: '#0d1720',
          800: '#142A3A',
          700: '#1e3b50',
          600: '#2c5370'
        },
        charcoal: {
          900: '#11161d',
          800: '#17232B',
          700: '#212f3a'
        },
        steel: {
          400: '#94a3b8',
          500: '#80909A',
          600: '#64748b'
        },
        accent: {
          teal: '#237D86',
          tealHover: '#1B656D',
          tealGlow: 'rgba(35, 125, 134, 0.25)',
          tealLight: 'rgba(35, 125, 134, 0.10)'
        },
        canvas: {
          light: '#F7FBFC',
          card: '#ffffff',
          accent: '#EAF5F6',
          border: '#DFE9EC'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Manrope', 'sans-serif']
      },
      borderRadius: {
        '2xl': '20px',
        '3xl': '24px'
      }
    },
  },
  plugins: [],
}
