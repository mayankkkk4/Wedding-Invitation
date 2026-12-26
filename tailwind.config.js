/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F7F3EA',
        cream: '#FDFBF6',
        parchment: '#EFE7D8',
        sandstone: '#E3D5C1',
        blush: '#D8B5A5',
        rose: '#B98F83',
        warmbrown: '#755746',
        gold: {
          DEFAULT: '#C5A477',
          light: '#DBC39E',
          dark: '#9A784B',
          pale: '#EFE3CF',
        },
        sienna: '#755746',
        ink: '#3A2B22',
        muted: '#7B6658',
        sage: '#8A917E',
        sindoor: '#9B5A52',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Noto Serif Devanagari"', 'Georgia', 'serif'],
        display: ['"Cinzel"', '"Tiro Devanagari Hindi"', 'Georgia', 'serif'],
        body: ['"Lora"', '"Noto Serif Devanagari"', 'Georgia', 'serif'],
        hindi: ['"Tiro Devanagari Hindi"', '"Noto Serif Devanagari"', 'serif'],
      },
      boxShadow: {
        card: '0 22px 54px -22px rgba(117, 87, 70, 0.24), 0 4px 16px -6px rgba(197, 164, 119, 0.18)',
        soft: '0 10px 28px -12px rgba(117, 87, 70, 0.16)',
        gold: '0 8px 24px -6px rgba(154, 120, 75, 0.28)',
      },
    },
  },
  plugins: [],
};
