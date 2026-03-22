/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          amber: "#F59E0B",
          bronze: "#A16207",
          charcoal: "#09090B",
          stone: "#1C1917",
          mist: "#E7E5E4"
        }
      },
      boxShadow: {
        ambient: "0 30px 90px rgba(0, 0, 0, 0.35)",
        glow: "0 20px 60px rgba(245, 158, 11, 0.18)"
      },
      backgroundImage: {
        "radial-amber":
          "radial-gradient(circle at top, rgba(245,158,11,0.24), transparent 48%)"
      }
    }
  },
  plugins: []
};

