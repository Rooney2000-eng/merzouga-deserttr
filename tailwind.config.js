/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans:  ['var(--font-jost)', 'system-ui', 'sans-serif'],
      },
      colors: {
        gold:  { DEFAULT: '#c8922a', light: '#e8c06a', pale: '#f5e4b8' },
        sand:  '#d4b896',
        night: '#0c0804',
        deep:  '#140e08',
        ember: '#2e1e0e',
      },
      animation: {
        'marquee':         'marquee 30s linear infinite',
        'marquee-reverse': 'marquee 38s linear infinite reverse',
        'float':           'float 6s ease-in-out infinite',
        'pulse-gold':      'pulse-gold 2s ease-in-out infinite',
        'fade-up':         'fade-up 0.8s ease forwards',
      },
      keyframes: {
        marquee:      { '0%':{ transform:'translateX(0)' }, '100%':{ transform:'translateX(-50%)' } },
        float:        { '0%,100%':{ transform:'translateY(0)' }, '50%':{ transform:'translateY(-12px)' } },
        'pulse-gold': { '0%,100%':{ opacity:'0.3' }, '50%':{ opacity:'1' } },
        'fade-up':    { '0%':{ opacity:'0', transform:'translateY(20px)' }, '100%':{ opacity:'1', transform:'translateY(0)' } },
      },
    },
  },
  plugins: [],
}
