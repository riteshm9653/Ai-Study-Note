/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      keyframes: {
        scroll: {
          "0%": { transform: "translateY(0%)" },
          "100%": { transform: "translateY(-50%)" }, // scrolls half of the content
        },
      },
      animation: {
        "scroll-slow": "scroll 20s linear infinite",
      },

      colors: {
        primary: "#2B85FF", // Example primary color
        secondary: "#EF863F", // Example secondary color
        "octocat-dark": "#1C1C1E",
        "octocat-gray": "#2C2C2E",
        "octocat-light-gray": "#A0A0A0",
        "octocat-blue": "#007AFF", // Example b
      },
    },

    plugins: [],
  },
};
