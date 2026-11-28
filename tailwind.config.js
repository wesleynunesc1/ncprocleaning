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
          bg: '#FBF9F5',           // Bege Claro / Warm Alabaster institucional
          bgAlt: '#F5F0E8',        // Bege suave para seções alternadas
          card: '#FFFFFF',         // Branco puro para elevação dos cards
          subtle: '#E8EDF5',       // Azul-gelo suave de transição
          ice: '#D8E2F0',          // Azul claro
          royal: '#3D4C87',        // Azul Royal Principal (Referência The Maids)
          royalHover: '#2E3B6E',   // Azul Royal escurecido para hover
          royalLight: '#4B5E9E',   // Variação luminosa
          yellow: '#F5D327',       // Amarelo Dourado das referências para estrelas/destaques
          navy: '#152136',         // Navy Profundo para títulos e contrastes nobres
          navyMuted: '#24344D',    // Navy corporativo
          textSecondary: '#5A6878',// Texto secundário legível
          border: '#E8E4DC',       // Borda bege suave
          borderBlue: '#CBD7E8',   // Borda azul suave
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
