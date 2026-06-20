/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0E1626',
        paper: '#F5F7FB',
        circuit: {
          DEFAULT: '#2A4DF0',
          dark: '#1B33B0',
          light: '#E8ECFE',
        },
        spark: {
          DEFAULT: '#FFB200',
          light: '#FFF3D6',
        },
        mint: {
          DEFAULT: '#16C79A',
          light: '#DFF8F0',
        },
        coral: '#FF5D5D',
      },
      fontFamily: {
        display: ['"Fredoka"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'circuit-grid':
          "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: '28px 28px',
      },
    },
  },
  plugins: [],
}
