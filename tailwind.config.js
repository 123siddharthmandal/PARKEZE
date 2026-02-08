/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'neon-green': 'var(--neon-green, #00ff88)',
        'neon-cyan': 'var(--neon-cyan, #00d4ff)',
        'neon-blue': 'var(--neon-blue, #4d8aff)',
      },
    },
  },
  plugins: [],
}
