/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#ebf4ff',
          100: '#d6e9ff',
          500: '#2b6cb0',
          600: '#2c5282',
          700: '#1a365d',
          900: '#1a365d',
        },
        accent: {
          gold: '#d69e2e',
          red: '#e53e3e',
        }
      },
    },
  },
  plugins: [],
};
