import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertProspettoSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/prospetti", async (req, res) => {
    try {
      const prospetti = await storage.getAllProspetti();
      res.json(prospetti);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch prospetti" });
    }
  });

  app.post("/api/prospetti", async (req, res) => {
    try {
      const validatedData = insertProspettoSchema.parse(req.body);
      const prospetto = await storage.createProspetto(validatedData);
      res.status(201).json(prospetto);
    } catch (error) {
      if (error instanceof Error && error.name === "ZodError") {
        res.status(400).json({ message: "Invalid data" });
      } else {
        res.status(500).json({ message: "Failed to create prospetto" });
      }
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
