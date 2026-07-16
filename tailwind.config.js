/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./pages/**/*.{html,js}",
    "./pages/user/**/*.{html,js}",
    "./pages/admin/**/*.{html,js}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#121214',      // Base gelap elegan
          card: '#1B1B2F',      // Latar belakang kartu/box
          primary: '#E43F5A',   // Merah coral aksen seni
          accent: '#1F4068',    // Biru pemanis (minimalis)
          muted: '#A0AEC0',     // Teks sekunder
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}