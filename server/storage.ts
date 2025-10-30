import {
  users,
  donations,
  ngoProfiles,
  type User,
  type UpsertUser,
  type Donation,
  type InsertDonation,
  type NgoProfile,
  type InsertNgoProfile,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc } from "drizzle-orm";

export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserType(userId: string, userType: string, phone?: string): Promise<User>;

  // NGO Profile operations
  getNgoProfile(userId: string): Promise<NgoProfile | undefined>;
  createNgoProfile(profile: InsertNgoProfile): Promise<NgoProfile>;
  getAllNgoProfiles(): Promise<NgoProfile[]>;

  // Donation operations
  createDonation(donation: InsertDonation): Promise<Donation>;
  getDonation(id: string): Promise<Donation | undefined>;
  getDonationsByDonor(donorId: string): Promise<Donation[]>;
  getAvailableDonations(): Promise<Donation[]>;
  getCollectedDonations(collectorId: string): Promise<Donation[]>;
  markDonationCollected(donationId: string, collectorId: string): Promise<Donation>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async updateUserType(userId: string, userType: string, phone?: string): Promise<User> {
    const updateData: any = { userType, updatedAt: new Date() };
    if (phone) {
      updateData.phone = phone;
    }
    
    const [user] = await db
      .update(users)
      .set(updateData)
      .where(eq(users.id, userId))
      .returning();
    return user;
  }

  // NGO Profile operations
  async getNgoProfile(userId: string): Promise<NgoProfile | undefined> {
    const [profile] = await db
      .select()
      .from(ngoProfiles)
      .where(eq(ngoProfiles.userId, userId));
    return profile;
  }

  async createNgoProfile(profileData: InsertNgoProfile): Promise<NgoProfile> {
    const [profile] = await db
      .insert(ngoProfiles)
      .values(profileData)
      .returning();
    return profile;
  }

  async getAllNgoProfiles(): Promise<NgoProfile[]> {
    return await db.select().from(ngoProfiles);
  }

  // Donation operations
  async createDonation(donationData: InsertDonation): Promise<Donation> {
    const [donation] = await db
      .insert(donations)
      .values({
        ...donationData,
        availableFrom: new Date(donationData.availableFrom),
        availableUntil: new Date(donationData.availableUntil),
      })
      .returning();
    return donation;
  }

  async getDonation(id: string): Promise<Donation | undefined> {
    const [donation] = await db
      .select()
      .from(donations)
      .where(eq(donations.id, id));
    return donation;
  }

  async getDonationsByDonor(donorId: string): Promise<Donation[]> {
    return await db
      .select()
      .from(donations)
      .where(eq(donations.donorId, donorId))
      .orderBy(desc(donations.createdAt));
  }

  async getAvailableDonations(): Promise<Donation[]> {
    return await db
      .select()
      .from(donations)
      .where(eq(donations.status, "available"))
      .orderBy(desc(donations.createdAt));
  }

  async getCollectedDonations(collectorId: string): Promise<Donation[]> {
    return await db
      .select()
      .from(donations)
      .where(
        and(
          eq(donations.collectedBy, collectorId),
          eq(donations.status, "collected")
        )
      )
      .orderBy(desc(donations.collectedAt));
  }

  async markDonationCollected(
    donationId: string,
    collectorId: string
  ): Promise<Donation> {
    const [donation] = await db
      .update(donations)
      .set({
        status: "collected",
        collectedBy: collectorId,
        collectedAt: new Date(),
        updatedAt: new Date(),
      })
      .where(eq(donations.id, donationId))
      .returning();
    return donation;
  }
}

export const storage = new DatabaseStorage();
