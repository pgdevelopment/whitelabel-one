/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        cream: '#F7F4EF',
        anthracite: '#1E1E1E',
        muted: '#7A7268',
        'cream-dark': '#EDE9E1',
        terra: '#C4704F',
        'terra-dark': '#A85A3C',
        'terra-light': '#F0D5C8',
      },
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
        sans: ['DM Sans', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        soft: '0 20px 60px rgba(30,30,30,0.08)',
      },
    },
  },
  plugins: [],
};
