/** @type {import('tailwindcss').Config} */
export default {
  // ✅ Files to scan for class usage
  content: [
    "./index.html",               // Root HTML file
    "./src/**/*.{js,ts,jsx,tsx}", // All JS/TS/React source files
  ],

  // ✅ Theme customization
  theme: {
    extend: {
      // 🌀 Custom keyframe for toast entrance
      keyframes: {
        "fade-in-up": {
          "0%": { opacity: 0, transform: "translateY(20px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
      // 🔁 Hook animation name to the keyframe
      animation: {
        "fade-in-up": "fade-in-up 0.5s ease-out",
      },

      // 🎨 Optional: Add more colors, spacing, etc. here
      // colors: {
      //   brand: "#1DA1F2",
      // },
    },
  },

  // ✅ Plugins for better form and prose styling
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/typography"),
  ],
};
