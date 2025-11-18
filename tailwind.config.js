/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        level1: '#10b981',
        level2: '#3b82f6',
        level3: '#f59e0b',
        level4: '#ef4444',
      },
    },
  },
  plugins: [],
}
