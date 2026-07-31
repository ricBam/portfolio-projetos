export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#1c1c1f',
        'surface-alt': '#18181b',
        card: '#232328',
        ink: '#e9e9ec',
        muted: '#9a9aa5',
        gold: '#d9b45c',
        'gold-ink': '#1c1c1f',
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
