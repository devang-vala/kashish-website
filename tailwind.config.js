/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'heading': ['var(--font-baldonse)', 'sans-serif'],
        'body': ['var(--font-lato)', 'sans-serif'],
        'sans': ['var(--font-lato)', 'sans-serif'],
        myfont: ["var(--font-myfont)"],
        biotrons: ["var(--font-biotrons)"],
      },
      colors: {
        'kashish': {
          primary: 'hsl(262 80% 50%)',
          secondary: 'hsl(330 80% 60%)',
          accent: 'hsl(48 96% 53%)',
          dark: 'hsl(0 0% 0%)',
          light: 'hsl(0 0% 100%)',
          background: 'hsl(262 80% 10%)',
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-in-out',
        'fade-in-up': 'fadeInUp 0.8s ease-in-out',
        'glitch': 'glitchWave 0.3s ease-in-out',
        'neonPulse': 'neonPulse 2s ease-in-out infinite',
        'slideUp': 'slideUp 0.8s ease-out forwards',
        'scanline': 'scanline 3s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { 
            opacity: '0',
            transform: 'translateY(30px)'
          },
          '100%': { 
            opacity: '1',
            transform: 'translateY(0)'
          },
        },
        glitchWave: {
          '0%, 100%': { transform: 'translateX(0) skewX(0deg)' },
          '25%': { transform: 'translateX(-2px) skewX(-2deg)' },
          '75%': { transform: 'translateX(2px) skewX(2deg)' },
        },
        neonPulse: {
          '0%, 100%': { textShadow: '0 0 10px currentColor, 0 0 20px currentColor, 0 0 30px currentColor' },
          '50%': { textShadow: '0 0 20px currentColor, 0 0 30px currentColor, 0 0 40px currentColor, 0 0 50px currentColor' },
        },
        slideUp: {
          'from': { opacity: '0', transform: 'translateY(30px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
      }
    },
  },
  plugins: [],
}