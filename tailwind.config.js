/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        panel: '#171717',
        panel2: '#212121',
        bubble: '#2f2f2f',
      },
    },
  },
  plugins: [],
};
