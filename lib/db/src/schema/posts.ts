import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const postsTable = pgTable("posts", {
  id: serial("id").primaryKey(),
  professionalId: integer("professional_id").notNull(),
  professionalName: text("professional_name").notNull(),
  profession: text("profession").notNull(),
  avatarColor: text("avatar_color").notNull().default("#1B4FD8"),
  initials: text("initials").notNull().default("P"),
  description: text("description").notNull(),
  imageGradientFrom: text("image_gradient_from").notNull().default("#1B4FD8"),
  imageGradientTo: text("image_gradient_to").notNull().default("#0D3BB5"),
  likes: integer("likes").notNull().default(0),
  comments: integer("comments").notNull().default(0),
  category: text("category").notNull().default(""),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertPostSchema = createInsertSchema(postsTable).omit({
  id: true,
  createdAt: true,
});
export type InsertPost = z.infer<typeof insertPostSchema>;
export type Post = typeof postsTable.$inferSelect;
