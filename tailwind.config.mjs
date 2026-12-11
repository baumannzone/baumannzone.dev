/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  // Touch screens keep :hover on after a tap, so only apply it with a real pointer
  future: {
    hoverOnlyWhenSupported: true,
  },
  theme: {
    extend: {
      transitionTimingFunction: {
        // Strong ease-out: starts fast and settles gently (the default curve is too weak)
        out: 'cubic-bezier(0.23, 1, 0.32, 1)',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
