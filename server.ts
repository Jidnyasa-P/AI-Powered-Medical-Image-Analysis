import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Simulated AI Prediction API
  app.post("/api/predict", (req, res) => {
    // Simulate processing delay
    setTimeout(() => {
      const random = Math.random();
      const result = random > 0.5 ? "Pneumonia Detected" : "Normal";
      const confidence = (Math.random() * (0.99 - 0.75) + 0.75).toFixed(4);
      
      res.json({
        prediction: result,
        confidence: parseFloat(confidence),
        timestamp: new Date().toISOString(),
        details: result === "Pneumonia Detected" 
          ? "Analysis shows opacities in the lung fields consistent with inflammatory processes."
          : "Lung fields appear clear. No significant abnormalities detected."
      });
    }, 2000);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
