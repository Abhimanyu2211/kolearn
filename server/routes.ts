import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertLeadSchema, insertContactRequestSchema, insertCallBookingSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Consultation request endpoint
  app.post("/api/consultation", async (req, res) => {
    try {
      const leadData = insertLeadSchema.parse(req.body);
      const result = await storage.createLead(leadData);
      res.json({ success: result.success, leadId: result.id });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid form data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to process consultation request" });
      }
    }
  });

  // Contact request endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const contactData = insertContactRequestSchema.parse(req.body);
      const result = await storage.createContactRequest(contactData);
      res.json({ success: result.success, contactId: result.id });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid form data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to process contact request" });
      }
    }
  });

  // Call booking endpoint
  app.post("/api/book-call", async (req, res) => {
    try {
      const callBookingData = insertCallBookingSchema.parse(req.body);
      const result = await storage.createCallBooking(callBookingData);
      res.json({ success: result.success, bookingId: result.id });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid form data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to process call booking" });
      }
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
