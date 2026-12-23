import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { branches, products, type Branch, type Product } from "@/db/schema";

export async function getAllProducts(): Promise<Product[]> {
  "use cache";
  return db.select().from(products).orderBy(asc(products.sortOrder));
}

export async function getFeaturedProducts(): Promise<Product[]> {
  "use cache";
  return db
    .select()
    .from(products)
    .where(eq(products.featured, true))
    .orderBy(asc(products.sortOrder));
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  "use cache";
  const rows = await db
    .select()
    .from(products)
    .where(eq(products.slug, slug))
    .limit(1);
  return rows[0] ?? null;
}

export async function getAllBranches(): Promise<Branch[]> {
  "use cache";
  return db.select().from(branches).orderBy(asc(branches.sortOrder));
}
