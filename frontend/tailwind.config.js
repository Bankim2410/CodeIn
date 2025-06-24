export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0f0f0f',
        card: '#1f2937',
        primary: '#7c3aed',
        primaryDark: '#6d28d9',
        accent: '#f472b6',
        secondaryText: '#d1d5db',
      },
      fontFamily: {
      sans: ['Inter', 'sans-serif'],
    },
      boxShadow: {
        'custom': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      },
    },
  },
  plugins: [],
}
