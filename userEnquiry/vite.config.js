import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import flowbite from "flowbite/plugin";

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/flowbite/**/*.js", // ✅ Include Flowbite
  ],
  theme: {
    extend: {},
  },
  plugins: [flowbite-react, tailwindcss(),
    react()]
};
