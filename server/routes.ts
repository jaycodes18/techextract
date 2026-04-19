import type { Express } from "express";
import { createServer, type Server } from "http";
import { DEMO_RESULTS, getDemoResult } from "./demoData";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // POST /api/analyze
  // Body: { imageBase64: string, mimeType?: string, hint?: string }
  // Returns: analysis JSON (demo mode — no API key needed)
  app.post("/api/analyze", async (req, res) => {
    const { hint = "laptop" } = req.body;

    // Simulate a realistic thinking delay (1.5–2.5s)
    const delay = 1500 + Math.random() * 1000;
    await new Promise((r) => setTimeout(r, delay));

    const result = getDemoResult(hint);
    return res.json(result);
  });

  // GET /api/demo-devices — returns list of sample devices for the UI picker
  app.get("/api/demo-devices", (_req, res) => {
    res.json([
      { id: "laptop",   label: "MacBook Pro",        emoji: "💻", hint: "laptop" },
      { id: "keyboard", label: "Mechanical Keyboard", emoji: "⌨️", hint: "keyboard" },
      { id: "phone",    label: "Samsung Galaxy S21",  emoji: "📱", hint: "phone" },
      { id: "gpu",      label: "NVIDIA RTX 3070",     emoji: "🎮", hint: "gpu" },
      { id: "monitor",  label: "Dell 27\" Monitor",   emoji: "🖥️", hint: "monitor" },
    ]);
  });

  return httpServer;
}
