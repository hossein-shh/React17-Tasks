import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// فعال کردن پلاگین React در Vite
export default defineConfig({
  plugins: [react()],
});
