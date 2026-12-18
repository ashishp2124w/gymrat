/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: "#050505",
        surface: {
          DEFAULT: "#121212",
          elevated: "#1A1A1A",
          muted: "#232323",
        },
        border: {
          DEFAULT: "#262626",
          strong: "#363636",
        },
        accent: {
          DEFAULT: "#A3FF12",
          dark: "#82CC0E",
          muted: "#203304",
        },
        txt: {
          primary: "#F5F5F5",
          secondary: "#A1A1AA",
          muted: "#71717A",
        },
        status: {
          success: "#22C55E",
          warning: "#F59E0B",
          danger: "#EF4444",
          info: "#38BDF8",
        },
      },
      borderRadius: {
        card: "20px",
        tile: "16px",
        pill: "999px",
      },
    },
  },
  plugins: [],
};
