import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Body parser
  app.use(express.json());

  // Stubbed API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "HossamELwardany HR System API is running." });
  });

  // Example API for employees
  app.get("/api/employees", (req, res) => {
    res.json({
      success: true,
      data: [
        { id: 'H-01', name: 'أحمد علي حسن', role: 'مبرمج أول', dept: 'IT' },
        { id: 'H-02', name: 'سارة محمد حسن', role: 'أخصائي تسويق', dept: 'Marketing' }
      ]
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
