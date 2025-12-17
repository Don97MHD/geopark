    // tailwind.config.js
    /** @type {import('tailwindcss').Config} */
    module.exports = {
        content: [
          "./pages/**/*.{js,ts,jsx,tsx,mdx}",
          "./components/**/*.{js,ts,jsx,tsx,mdx}",
          "./app/**/*.{js,ts,jsx,tsx,mdx}",
        ],
        theme: {
          extend: {
            fontFamily: {
              inter: ['Inter', 'sans-serif'],
            },
            colors: {
              primary: '#4CAF50',
              secondary: '#FFC107',
              accent: '#2196F3',
              background: '#F8F8F8',
              text: '#333333',
              lightText: '#666666',
            }
          },
        },
        plugins: [],
      };
      