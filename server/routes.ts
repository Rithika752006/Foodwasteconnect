import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertDonationSchema, insertNgoProfileSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get("/api/auth/user", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Update user type (donor or NGO)
  app.post("/api/users/update-type", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { userType, phone } = req.body;

      if (!userType || !["donor", "ngo"].includes(userType)) {
        return res.status(400).json({ message: "Invalid user type" });
      }

      const user = await storage.updateUserType(userId, userType, phone);
      res.json(user);
    } catch (error) {
      console.error("Error updating user type:", error);
      res.status(500).json({ message: "Failed to update user type" });
    }
  });

  // NGO Profile routes
  app.post("/api/ngo/profile", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      
      // Validate request body
      const profileData = insertNgoProfileSchema.parse({
        ...req.body,
        userId,
      });

      const profile = await storage.createNgoProfile(profileData);
      
      // Update user type to NGO
      await storage.updateUserType(userId, "ngo");

      res.json(profile);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid profile data", errors: error.errors });
      }
      console.error("Error creating NGO profile:", error);
      res.status(500).json({ message: "Failed to create NGO profile" });
    }
  });

  app.get("/api/ngo/profile", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const profile = await storage.getNgoProfile(userId);
      
      if (!profile) {
        return res.status(404).json({ message: "NGO profile not found" });
      }

      res.json(profile);
    } catch (error) {
      console.error("Error fetching NGO profile:", error);
      res.status(500).json({ message: "Failed to fetch NGO profile" });
    }
  });

  app.get("/api/ngos", isAuthenticated, async (req: any, res) => {
    try {
      const profiles = await storage.getAllNgoProfiles();
      res.json(profiles);
    } catch (error) {
      console.error("Error fetching NGO profiles:", error);
      res.status(500).json({ message: "Failed to fetch NGO profiles" });
    }
  });

  // Donation routes
  app.post("/api/donations", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;

      // Validate request body
      const donationData = insertDonationSchema.parse({
        ...req.body,
        donorId: userId,
      });

      const donation = await storage.createDonation(donationData);
      res.json(donation);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid donation data", errors: error.errors });
      }
      console.error("Error creating donation:", error);
      res.status(500).json({ message: "Failed to create donation" });
    }
  });

  app.get("/api/donations", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const donations = await storage.getDonationsByDonor(userId);
      res.json(donations);
    } catch (error) {
      console.error("Error fetching donations:", error);
      res.status(500).json({ message: "Failed to fetch donations" });
    }
  });

  app.get("/api/donations/available", isAuthenticated, async (req: any, res) => {
    try {
      const donations = await storage.getAvailableDonations();
      res.json(donations);
    } catch (error) {
      console.error("Error fetching available donations:", error);
      res.status(500).json({ message: "Failed to fetch available donations" });
    }
  });

  app.get("/api/donations/collected", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const donations = await storage.getCollectedDonations(userId);
      res.json(donations);
    } catch (error) {
      console.error("Error fetching collected donations:", error);
      res.status(500).json({ message: "Failed to fetch collected donations" });
    }
  });

  app.get("/api/donations/:id", isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const donation = await storage.getDonation(id);

      if (!donation) {
        return res.status(404).json({ message: "Donation not found" });
      }

      res.json(donation);
    } catch (error) {
      console.error("Error fetching donation:", error);
      res.status(500).json({ message: "Failed to fetch donation" });
    }
  });

  app.post("/api/donations/:id/collect", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { id } = req.params;

      const donation = await storage.getDonation(id);
      if (!donation) {
        return res.status(404).json({ message: "Donation not found" });
      }

      if (donation.status !== "available") {
        return res.status(400).json({ message: "Donation is no longer available" });
      }

      const updatedDonation = await storage.markDonationCollected(id, userId);
      res.json(updatedDonation);
    } catch (error) {
      console.error("Error marking donation as collected:", error);
      res.status(500).json({ message: "Failed to mark donation as collected" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
