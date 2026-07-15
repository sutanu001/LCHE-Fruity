import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { products, categories } from "@db/schema";
import { eq, desc, sql } from "drizzle-orm";
import { mockProducts, mockCategories } from "./lib/mock-data";

export const productRouter = createRouter({
  list: publicQuery.query(async () => {
    try {
      const db = getDb();
      const allProducts = await db.select().from(products).orderBy(desc(products.createdAt));
      return allProducts;
    } catch (err: any) {
      if (err.message === "DATABASE_URL_NOT_CONFIGURED") {
        return mockProducts;
      }
      throw err;
    }
  }),

  featured: publicQuery.query(async () => {
    try {
      const db = getDb();
      const featuredProducts = await db
        .select()
        .from(products)
        .where(sql`${products.featured} = 1`)
        .orderBy(desc(products.createdAt));
      return featuredProducts;
    } catch (err: any) {
      if (err.message === "DATABASE_URL_NOT_CONFIGURED") {
        return mockProducts.filter((p) => p.featured === 1);
      }
      throw err;
    }
  }),

  bySlug: publicQuery
    .input(z.object({ slug: z.string() }))
    .query(async ({ input }) => {
      try {
        const db = getDb();
        const [product] = await db
          .select()
          .from(products)
          .where(eq(products.slug, input.slug));
        return product || null;
      } catch (err: any) {
        if (err.message === "DATABASE_URL_NOT_CONFIGURED") {
          return mockProducts.find((p) => p.slug === input.slug) || null;
        }
        throw err;
      }
    }),

  byCategory: publicQuery
    .input(z.object({ categorySlug: z.string() }))
    .query(async ({ input }) => {
      try {
        const db = getDb();
        const [category] = await db
          .select()
          .from(categories)
          .where(eq(categories.slug, input.categorySlug));
        
        if (!category) return [];

        const categoryProducts = await db
          .select()
          .from(products)
          .where(eq(products.categoryId, category.id));
        
        return categoryProducts;
      } catch (err: any) {
        if (err.message === "DATABASE_URL_NOT_CONFIGURED") {
          const category = mockCategories.find((c) => c.slug === input.categorySlug);
          if (!category) return [];
          return mockProducts.filter((p) => p.categoryId === category.id);
        }
        throw err;
      }
    }),

  categories: publicQuery.query(async () => {
    try {
      const db = getDb();
      const allCategories = await db.select().from(categories);
      return allCategories;
    } catch (err: any) {
      if (err.message === "DATABASE_URL_NOT_CONFIGURED") {
        return mockCategories;
      }
      throw err;
    }
  }),
});
