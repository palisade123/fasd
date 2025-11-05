/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f2f9f3',
          100: '#e0f0e2',
          200: '#bde0c1',
          300: '#91c595',
          400: '#64a36b',
          500: '#3d7f47',
          600: '#2f6336',
          700: '#244c2a',
          800: '#1d3b22',
          900: '#132614',
        },
        earth: {
          50: '#f8f5f0',
          100: '#efe6d6',
          200: '#ddc49e',
          300: '#c4a06b',
          400: '#a77944',
          500: '#80542a',
          600: '#684320',
          700: '#513419',
          800: '#3c2712',
          900: '#25170b',
        },
      },
      fontFamily: {
        display: ['Poppins', 'ui-sans-serif', 'system-ui'],
        body: ['"Open Sans"', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
}

