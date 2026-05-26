/** @type {import('tailwindcss').Config} */
// Tokens de marca BancoSol (morado primario, naranja secundario, etc.)
// extraidos del CSS real del sitio. Ver ESTRUCTURA.md.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#F4F0FF', 100: '#ECE4FF', 200: '#D9C7FF', 300: '#C0A3FF',
          400: '#A370FF', 500: '#7F0FFF', 600: '#6B0CD6', 700: '#5A0AB4',
          800: '#51009F', 900: '#3D0077', 950: '#26004A',
        },
        secondary: {
          50:  '#FFF5E9', 100: '#FFE7C7', 200: '#FFD49E', 300: '#FFC074',
          400: '#FFB052', 500: '#FF9F32', 600: '#F08600', 700: '#C46B00',
          800: '#965200', 900: '#6B3B00',
        },
        accent: { DEFAULT: '#C12B5A', light: '#E0283E' },
        ink: { DEFAULT: '#2C3131', soft: '#52595D', muted: '#999999', line: '#E1E1E6' },
      },
      fontFamily: {
        sans: ['Graphik', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      borderRadius: { card: '16px', 'card-sm': '12px', pill: '50rem' },
      backgroundImage: {
        'brand-warm': 'linear-gradient(97.59deg, #C12B5A 12.41%, #FF9F32 91.98%)',
        'brand-home': 'linear-gradient(180deg, #F4F0FF 0%, #FFFFFF 100%)',
      },
      boxShadow: {
        card: '0 4px 24px rgba(81, 0, 159, 0.08)',
        'card-hover': '0 8px 32px rgba(81, 0, 159, 0.14)',
      },
    },
  },
  plugins: [],
};
