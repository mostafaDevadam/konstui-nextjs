/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './node_modules/konsta/react/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
       colors: {
        primary: {
          light: '#ff9800', // Material light orange tint
          DEFAULT: '#ff5722', // Main native orange hex code
          dark: '#e64a19', // Material dark orange tint
        },
      },
    },
  },
  plugins: [],
};