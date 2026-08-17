/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0B0E13',
          surface: '#12161D',
          raised: '#1A1F28',
          border: '#262C36',
        },
        text: {
          DEFAULT: '#EDEFF2',
          muted: '#9AA3AF',
          faint: '#5E6673',
        },
        amber: {
          DEFAULT: '#F2B84B',
          dim: '#B98C3A',
        },
        violet: {
          DEFAULT: '#7C8CF8',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      maxWidth: {
        content: '1120px',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) both',
        blink: 'blink 1s step-end infinite',
      },
    },
  },
  plugins: [],
}
