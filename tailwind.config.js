/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'void': '#0a0a0a',
        'crimson': '#ff003c',
        'crimson-dark': '#cc0030',
        'crimson-glow': '#ff003c40',
        'ash': '#1a1a1a',
        'ember': '#ff6b35',
        'smoke': '#2a2a2a',
        'ghost': '#888888',
        'bone': '#f0f0f0',
      },
      fontFamily: {
        'display': ['Anton', 'sans-serif'],
        'heading': ['Oswald', 'sans-serif'],
        'body': ['Space Mono', 'monospace'],
      },
      boxShadow: {
        'comic': '4px 4px 0px #ff003c',
        'comic-white': '4px 4px 0px #ffffff',
        'comic-dark': '4px 4px 0px #000000',
        'glow-red': '0 0 20px #ff003c80, 0 0 40px #ff003c40',
        'glow-red-sm': '0 0 10px #ff003c60',
        'inset-red': 'inset 0 0 30px #ff003c20',
      },
      animation: {
        'sharingan': 'sharingan 2s linear infinite',
        'glitch': 'glitch 0.3s steps(2) infinite',
        'glitch-text': 'glitch-text 3s infinite',
        'pulse-red': 'pulse-red 2s ease-in-out infinite',
        'scan': 'scan 2s linear infinite',
        'flicker': 'flicker 0.15s infinite',
        'slide-in': 'slide-in 0.3s ease-out',
        'panel-reveal': 'panel-reveal 0.4s ease-out forwards',
      },
      keyframes: {
        'sharingan': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'glitch': {
          '0%': { clipPath: 'inset(0 0 95% 0)', transform: 'translate(-4px, 0)' },
          '25%': { clipPath: 'inset(40% 0 50% 0)', transform: 'translate(4px, 0)' },
          '50%': { clipPath: 'inset(80% 0 10% 0)', transform: 'translate(-4px, 0)' },
          '75%': { clipPath: 'inset(20% 0 70% 0)', transform: 'translate(4px, 0)' },
          '100%': { clipPath: 'inset(95% 0 0 0)', transform: 'translate(0, 0)' },
        },
        'glitch-text': {
          '0%, 90%, 100%': { textShadow: 'none', transform: 'none' },
          '92%': { textShadow: '-2px 0 #ff003c, 2px 0 #00ffff', transform: 'translate(2px, 0)' },
          '94%': { textShadow: '2px 0 #ff003c, -2px 0 #00ffff', transform: 'translate(-2px, 0)' },
          '96%': { textShadow: '-2px 0 #ff003c, 2px 0 #00ffff', transform: 'translate(0, 0)' },
        },
        'pulse-red': {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 10px #ff003c60' },
          '50%': { opacity: '0.7', boxShadow: '0 0 30px #ff003c, 0 0 60px #ff003c60' },
        },
        'scan': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        'panel-reveal': {
          '0%': { opacity: '0', transform: 'skewX(-12deg) translateX(-20px)' },
          '100%': { opacity: '1', transform: 'skewX(-12deg) translateX(0)' },
        },
        'slide-in': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'flicker': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
      },
      backgroundImage: {
        'manga-lines': 'repeating-linear-gradient(0deg, transparent, transparent 2px, #ffffff05 2px, #ffffff05 4px)',
        'speed-lines': 'repeating-conic-gradient(from 0deg, #ff003c05 0deg 10deg, transparent 10deg 20deg)',
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
}
