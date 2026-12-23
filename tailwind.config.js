/** @type {import('tailwindcss').Config} */
export default {
  // hover: styles apply only on devices that can hover, so taps on touch screens do not stick.
  future: { hoverOnlyWhenSupported: true },
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Dark-only palette.
      colors: {
        page: '#0F0F0F', // page background
        'page-2': '#141414', // alternating section band
        surface: '#1C1C1C', // cards
        'surface-2': '#202020', // raised areas inside cards
        plate: '#181818', // frames around cards
        well: '#0A0A0A', // deepest inset
        chip: '#272727', // tags, labels
        ink: '#F2F2F2', // headings, primary buttons
        'on-ink': '#111111', // text on ink
        body: '#D4D5D8', // running text
        muted: '#9C9C9C', // secondary text
        quiet: '#8E8E8E', // captions; the darkest grey that stays readable (4.5:1) on every card colour
        line: '#282828', // borders
        'line-2': '#383838', // stronger borders
        accent: '#E8602A',
        'accent-ink': '#F08A5F',
        field: '#242424', // FAQ rows, inputs
        raised: '#303030', // toggle buttons on field rows
        ok: '#3DD68C',
        'ok-bg': '#3DD68C1F',
      },
      fontFamily: {
        // One variable font for both UI text and display headings.
        sans: ['"Cal Sans"', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
        display: ['"Cal Sans"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        page: '1200px',
      },
      boxShadow: {
        lift: '0 0 0 1px rgba(255,255,255,0.08), 0 1px 2px rgba(0,0,0,0.3)',
        raised: 'inset 0 1px 0 rgba(255,255,255,0.06), 0 0 0 1px rgba(255,255,255,0.07), 0 1px 2px rgba(0,0,0,0.3)',
        float: '0 0 0 1px rgba(255,255,255,0.06), 0 2px 6px -2px rgba(0,0,0,0.4), 0 16px 32px -12px rgba(0,0,0,0.6)',
        well: 'inset 0 1px 3px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(255,255,255,0.05), 0 1px 0 rgba(255,255,255,0.04)',
        btn: '0 1px 2px rgba(0,0,0,0.3)',
      },
      transitionTimingFunction: {
        hp: 'cubic-bezier(.19,1,.22,1)',
        'out-quint': 'cubic-bezier(.22,1,.36,1)',
      },
    },
  },
  plugins: [],
};
