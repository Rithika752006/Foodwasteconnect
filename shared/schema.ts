import { sql } from "drizzle-orm";
import {
  pgTable,
  varchar,
  text,
  timestamp,
  index,
  jsonb,
  integer,
  real,
  boolean,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table (required for Replit Auth)
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)]
);

// Users table (required for Replit Auth, extended with user type)
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  userType: varchar("user_type", { length: 20 }).notNull().default("donor"),
  phone: varchar("phone", { length: 20 }),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;

// NGO Profiles table
export const ngoProfiles = pgTable("ngo_profiles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  organizationName: varchar("organization_name", { length: 255 }).notNull(),
  registrationNumber: varchar("registration_number", { length: 100 }),
  description: text("description"),
  address: text("address").notNull(),
  city: varchar("city", { length: 100 }).notNull(),
  latitude: real("latitude"),
  longitude: real("longitude"),
  serviceRadius: integer("service_radius").default(10),
  contactPerson: varchar("contact_person", { length: 255 }),
  verified: boolean("verified").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const ngoProfilesRelations = relations(ngoProfiles, ({ one, many }) => ({
  user: one(users, {
    fields: [ngoProfiles.userId],
    references: [users.id],
  }),
  collections: many(donations),
}));

export const insertNgoProfileSchema = createInsertSchema(ngoProfiles).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  verified: true,
});

export type InsertNgoProfile = z.infer<typeof insertNgoProfileSchema>;
export type NgoProfile = typeof ngoProfiles.$inferSelect;

// Food Donations table
export const donations = pgTable("donations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  donorId: varchar("donor_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  foodType: varchar("food_type", { length: 100 }).notNull(),
  quantity: varchar("quantity", { length: 100 }).notNull(),
  description: text("description"),
  pickupAddress: text("pickup_address").notNull(),
  city: varchar("city", { length: 100 }).notNull(),
  latitude: real("latitude"),
  longitude: real("longitude"),
  contactPhone: varchar("contact_phone", { length: 20 }).notNull(),
  availableFrom: timestamp("available_from").notNull(),
  availableUntil: timestamp("available_until").notNull(),
  status: varchar("status", { length: 20 })
    .notNull()
    .default("available"),
  collectedBy: varchar("collected_by").references(() => users.id, {
    onDelete: "set null",
  }),
  collectedAt: timestamp("collected_at"),
  imageUrl: varchar("image_url", { length: 500 }),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const donationsRelations = relations(donations, ({ one }) => ({
  donor: one(users, {
    fields: [donations.donorId],
    references: [users.id],
  }),
  collector: one(users, {
    fields: [donations.collectedBy],
    references: [users.id],
  }),
}));

export const insertDonationSchema = createInsertSchema(donations)
  .omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    status: true,
    collectedBy: true,
    collectedAt: true,
  })
  .extend({
    availableFrom: z.string(),
    availableUntil: z.string(),
  });

export type InsertDonation = z.infer<typeof insertDonationSchema>;
export type Donation = typeof donations.$inferSelect;
