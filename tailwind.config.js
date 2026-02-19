/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#141414',
        'background-elevated': '#181818',
        primary: '#e50914',
        'primary-hover': '#f6121d',
        muted: '#b3b3b3',
      },
    },
  },
  plugins: [],
}

