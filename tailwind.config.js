/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#1a1a2e',
          panel: '#16213e',
          border: '#0f3460',
          accent: '#e94560',
          hover: '#1f4068',
          text: '#eaeaea',
          muted: '#8892a0',
        },
      },
    },
  },
  plugins: [],
  corePlugins: {
    preflight: false,
  },
};
