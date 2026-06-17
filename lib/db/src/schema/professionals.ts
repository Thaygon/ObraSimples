import { boolean, integer, numeric, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const professionalsTable = pgTable("professionals", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  profession: text("profession").notNull(),
  rating: numeric("rating", { precision: 3, scale: 2 }).notNull().default("0"),
  reviewCount: integer("review_count").notNull().default(0),
  priceRange: text("price_range").notNull().default(""),
  verified: boolean("verified").notNull().default(false),
  online: boolean("online").notNull().default(false),
  avatarColor: text("avatar_color").notNull().default("#1B4FD8"),
  initials: text("initials").notNull().default("P"),
  description: text("description").notNull().default(""),
  specialties: text("specialties").array().notNull().default([]),
  lat: numeric("lat", { precision: 10, scale: 6 }).notNull().default("0"),
  lng: numeric("lng", { precision: 10, scale: 6 }).notNull().default("0"),
  completedJobs: integer("completed_jobs").notNull().default(0),
  responseTime: text("response_time").notNull().default(""),
  memberSince: text("member_since").notNull().default(""),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertProfessionalSchema = createInsertSchema(professionalsTable).omit({
  id: true,
  createdAt: true,
});
export type InsertProfessional = z.infer<typeof insertProfessionalSchema>;
export type Professional = typeof professionalsTable.$inferSelect;
