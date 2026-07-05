// import { defineConfig } from "vite";
// import react from "@vitejs/plugin-react";
// import tailwindcss from "@tailwindcss/vite";

// export default defineConfig({
//   base: "/HotelBookingWebsite/",
//   plugins: [
//     react(),
//     tailwindcss(),
//   ],
// });
// import { defineConfig } from "vite";
// import react from "@vitejs/plugin-react";
// import tailwindcss from "@tailwindcss/vite";

// export default defineConfig({
//   base: process.env.NODE_ENV === "production"
//     ? "/HotelBookingWebsite/"
//     : "/",
//   plugins: [
//     react(),
//     tailwindcss(),
//   ],
// });
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
});