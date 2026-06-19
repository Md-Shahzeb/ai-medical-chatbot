/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        espresso: {
          50: "#F7F3EC",
          100: "#EFE7D9",
          900: "#2A1E16",
          950: "#1F1610",
        },
        sand: {
          50: "#FAF7F0",
          100: "#F3EEE3",
          200: "#E8E0D1",
          300: "#D9CBB3",
          400: "#C9A876",
        },
        sage: {
          500: "#3FA66B",
        },
      },
      fontFamily: {
        serif: ["Lora", "Georgia", "ui-serif", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
