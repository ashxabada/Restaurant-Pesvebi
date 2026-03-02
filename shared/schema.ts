import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real, boolean, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const menuItems = pgTable("menu_items", {
  id: serial("id").primaryKey(),
  groupName: text("group_name").notNull().default(""),
  groupNameEn: text("group_name_en").default(""),
  groupNameRu: text("group_name_ru").default(""),
  nameKa: text("name_ka").notNull().default(""),
  nameEn: text("name_en").default(""),
  nameRu: text("name_ru").default(""),
  price: real("price").notNull().default(0),
  descriptionKa: text("description_ka").default(""),
  descriptionEn: text("description_en").default(""),
  descriptionRu: text("description_ru").default(""),
  isVegan: boolean("is_vegan").default(false),
  isVegetarian: boolean("is_vegetarian").default(false),
  isFasting: boolean("is_fasting").default(false),
  isPopular: boolean("is_popular").default(false),
  isActive: boolean("is_active").default(true),
  allergens: text("allergens").default("[]"),
  imageUrl: text("image_url").default(""),
  displayOrder: integer("display_order").default(0),
});

export const siteSettings = pgTable("site_settings", {
  key: text("key").primaryKey(),
  value: text("value").default(""),
});

export const uploadedFiles = pgTable("uploaded_files", {
  id: serial("id").primaryKey(),
  filename: text("filename").notNull(),
  mimeType: text("mime_type").notNull(),
  data: text("data").notNull(),
});

export const insertMenuItemSchema = createInsertSchema(menuItems).omit({ id: true });
export const insertSiteSettingSchema = createInsertSchema(siteSettings);
export const insertUploadedFileSchema = createInsertSchema(uploadedFiles).omit({ id: true });

export type InsertMenuItem = z.infer<typeof insertMenuItemSchema>;
export type MenuItem = typeof menuItems.$inferSelect;
export type InsertSiteSetting = z.infer<typeof insertSiteSettingSchema>;
export type SiteSetting = typeof siteSettings.$inferSelect;
export type UploadedFile = typeof uploadedFiles.$inferSelect;
export type InsertUploadedFile = z.infer<typeof insertUploadedFileSchema>;

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
