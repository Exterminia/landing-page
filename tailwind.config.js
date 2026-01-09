/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'esports-dark': '#0a0a0f',
        'esports-purple': '#6366f1',
        'esports-cyan': '#06b6d4',
        'esports-pink': '#ec4899',
      },
      fontFamily: {
        'esports': ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
