// tailwind.config.js
module.exports = {
    content: [
      "./src/**/*.{js,jsx,ts,tsx}",
      "./public/index.html"
    ],
    theme: {
      extend: {
        colors: {
          brand: {
            lightest: '#fff4e6',
            light: '#ffe8cc',
            medium: '#ffa94d',
            dark: '#ff922b',
          },
        },
        borderRadius: {
          '7': '7px'
        }
      },
    },
    plugins: [],
  }
  