/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bull: '#22c55e',
        bear: '#ef4444',
        neutral: '#6b7280',
      },
    },
  },
  plugins: [],
};
