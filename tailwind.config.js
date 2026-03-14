/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx}', './public/index.html'],
  theme: {
    extend: {
      colors: {
        // Canvas / surface hierarchy
        canvas:  '#0d0d14',   // page background
        surface: '#12121a',   // toolbar, node cards
        surf2:   '#1a1a28',   // input fields, secondary bg
        surf3:   '#252540',   // hover state
        // Border
        border:  '#2a2a3e',   // use as: border-border
        // Text
        dim:     '#94a3b8',   // secondary text
        muted:   '#64748b',   // label / meta text
      },
    },
  },
  plugins: [],
};
