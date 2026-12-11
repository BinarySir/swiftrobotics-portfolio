/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#0A101A',
          darkAlt: '#121B29',
          darkSoft: '#182233',
          cyan: '#35B9C7',
          cyanBright: '#00D9EE',
          cyanSoft: '#8EDCE5',
          light: '#F5F7FA',
          lightAlt: '#EDF2F6',
          surface: '#FFFFFF',
          text: '#111827',
          muted: '#64748B',
          border: '#DCE5EE',
        },
      },
      fontFamily: {
        heading: ['Manrope', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        content: '1200px',
      },
      boxShadow: {
        panel: '0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px rgba(15, 23, 42, 0.04)',
        lift: '0 10px 30px rgba(15, 23, 42, 0.08)',
      },
      backgroundImage: {
        'grid-dark': 'linear-gradient(to right, rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.06) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
}
