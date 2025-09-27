import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  server: {
    host: "0.0.0.0", // listen on all network interfaces
    port: 8080,
    allowedHosts: [
      "luminax-ai-5lxq.onrender.com", // ✅ add your Render domain
    ],
  },
}));
