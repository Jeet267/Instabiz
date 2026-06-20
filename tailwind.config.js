/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#0f172a',    // Deep slate
          steel: '#475569',   // Steel gray
          light: '#f8fafc',   // Crisp light gray
          blue: {
            DEFAULT: '#1e3a8a', // Corporate deep blue (matches logo gradient)
            light: '#3b82f6',   // Vibrant light blue
            dark: '#1e3a8a',
            metallic: '#2e4a80', // Metallic steel blue from logo
          }
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

