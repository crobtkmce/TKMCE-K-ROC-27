
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        kroc: {
          plum: "#26001F",
          magenta: "#51003F",
          pink: "#F02B72",
          orange: "#FF4B20",
          coral: "#EF6B63",
          light: "#FFF1F8",
        },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Outfit", "sans-serif"],
      },
    },
  },
  plugins: [],
};
