import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import fs from "node:fs";
import { validateReview } from "./api/_validate";

// Local-dev only: serves /api/reviews from a JSON file so the reviews feature
// works end-to-end without a database. Production uses the Vercel function in
// /api/reviews.ts (Neon Postgres).
function devReviewsApi(): Plugin {
  const store = path.resolve(__dirname, ".dev-reviews.json");
  const read = (): any[] => {
    try { return JSON.parse(fs.readFileSync(store, "utf8")); } catch { return []; }
  };
  const write = (rows: any[]) => fs.writeFileSync(store, JSON.stringify(rows, null, 2));

  return {
    name: "dev-reviews-api",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use("/api/reviews", (req, res) => {
        const send = (code: number, body: unknown) => {
          res.statusCode = code;
          res.setHeader("Content-Type", "application/json");
          res.setHeader("Cache-Control", "no-store");
          res.end(JSON.stringify(body));
        };

        if (req.method === "GET") return send(200, read());

        if (req.method === "POST") {
          let raw = "";
          req.on("data", (c) => (raw += c));
          req.on("end", () => {
            let parsed: unknown = {};
            try { parsed = JSON.parse(raw || "{}"); } catch { /* keep {} */ }
            const result = validateReview(parsed as any);
            if (!result.ok) return send(result.status, { error: result.error });
            const rows = read();
            const review = {
              id: Date.now(),
              ...result.value,
              createdAt: new Date().toISOString(),
            };
            rows.push(review);
            write(rows);
            return send(201, review);
          });
          return;
        }
        return send(405, { error: "Method not allowed." });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), devReviewsApi()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
      "@assets": path.resolve(__dirname, "src/assets/gallery"),
    },
    dedupe: ["react", "react-dom"],
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});
