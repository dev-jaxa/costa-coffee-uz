import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const products = sqliteTable("products", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  priceUzs: integer("price_uzs").notNull(),
  volume: text("volume").notNull(),
  category: text("category").notNull(), // "hot" | "iced" | "bakery"
  tags: text("tags").notNull().default(""), // e.g. "dairy-free iced"
  imageUrl: text("image_url").notNull(),
  featured: integer("featured", { mode: "boolean" }).notNull().default(false),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const branches = sqliteTable("branches", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  address: text("address").notNull(),
  hours: text("hours").notNull(),
  features: text("features").notNull(),
  badgeText: text("badge_text").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const users = sqliteTable("users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  phone: text("phone").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  createdAt: text("created_at").notNull(),
});

export const smsCodes = sqliteTable("sms_codes", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  phone: text("phone").notNull(),
  code: text("code").notNull(),
  expiresAt: text("expires_at").notNull(),
  used: integer("used", { mode: "boolean" }).notNull().default(false),
  createdAt: text("created_at").notNull(),
});

export const sessions = sqliteTable("sessions", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  token: text("token").notNull().unique(),
  userId: integer("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  expiresAt: text("expires_at").notNull(),
  createdAt: text("created_at").notNull(),
});

export const orders = sqliteTable("orders", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  userId: integer("user_id").references(() => users.id, { onDelete: "set null" }),
  orderCode: text("order_code").notNull().unique(),
  customerName: text("customer_name").notNull(),
  customerPhone: text("customer_phone").notNull(),
  fulfillmentMode: text("fulfillment_mode").notNull(), // "pickup" | "delivery"
  branchName: text("branch_name").notNull(),
  deliveryAddress: text("delivery_address").notNull().default(""),
  paymentMethod: text("payment_method").notNull(), // "payme" | "click" | "card" | "cash"
  subtotalUzs: integer("subtotal_uzs").notNull(),
  deliveryFeeUzs: integer("delivery_fee_uzs").notNull().default(0),
  totalUzs: integer("total_uzs").notNull(),
  status: text("status").notNull().default("received"),
  createdAt: text("created_at").notNull(),
});

export const orderItems = sqliteTable("order_items", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  orderId: integer("order_id")
    .notNull()
    .references(() => orders.id, { onDelete: "cascade" }),
  productSlug: text("product_slug").notNull(),
  productName: text("product_name").notNull(),
  sizeLabel: text("size_label").notNull(),
  addonsText: text("addons_text").notNull().default(""),
  quantity: integer("quantity").notNull(),
  unitPriceUzs: integer("unit_price_uzs").notNull(),
  lineTotalUzs: integer("line_total_uzs").notNull(),
});

export type Product = typeof products.$inferSelect;
export type Branch = typeof branches.$inferSelect;
export type User = typeof users.$inferSelect;
export type Order = typeof orders.$inferSelect;
export type OrderItem = typeof orderItems.$inferSelect;
