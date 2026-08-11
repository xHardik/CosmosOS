/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        glass: 'var(--glass)',
        'glass-border': 'var(--glass-border)',
      }
    },
  },
  plugins: [],
}
