import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: ["./test/setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
    // Process CSS Modules with readable class names: `styles.stack` → "stack".
    css: { include: /.+/, modules: { classNameStrategy: "non-scoped" } },
  },
});
