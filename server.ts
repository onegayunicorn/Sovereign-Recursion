import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

async function startServer() {
  const PORT = 3000;

  // Hyperfusion API endpoints
  app.get("/api/metrics/god-mode", (req, res) => {
    res.json({ 
        status: "OMEGA_LOCKED", 
        stability: 1.0,
        convergence: "STABILIZED",
        timestamp: Date.now()
    });
  });

  app.post("/api/chat", async (req, res) => {
    const { messages } = req.body;
    try {
        const model = ai.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent({
            contents: messages.map((m: any) => ({ role: m.role, parts: [{ text: m.content }] }))
        });
        res.json({ reply: result.text() });
    } catch (error) {
        res.status(500).json({ error: "Chat failed" });
    }
  });

  app.get("/api/analyze-threats", (req, res) => {
    // Simulated threat detection logic
    res.json({ threats: [], message: "No critical threats detected" });
  });

  app.get("/api/simulation-replay", (req, res) => {
    // Simulated replay data
    res.json({ logData: "Log reconstructed from immutable Arweave anchor" });
  });

  // Vite middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // For production builds
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
