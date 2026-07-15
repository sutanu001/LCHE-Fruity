import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { cartItems, products } from "@db/schema";
import { eq, and } from "drizzle-orm";

export const cartRouter = createRouter({
  get: publicQuery
    .input(z.object({ sessionId: z.string().optional() }).optional())
    .query(async ({ ctx, input }) => {
      try {
        const db = getDb();
        const userId = ctx.user?.id;
        
        let query;
        if (userId) {
          query = db.select().from(cartItems).where(eq(cartItems.userId, userId));
        } else if (input?.sessionId) {
          query = db.select().from(cartItems).where(eq(cartItems.sessionId, input.sessionId));
        } else {
          return [];
        }

        const items = await query;
        
        // Fetch product details for each cart item
        const itemsWithProducts = await Promise.all(
          items.map(async (item) => {
            const [product] = await db
              .select()
              .from(products)
              .where(eq(products.id, item.productId));
            return { ...item, product };
          })
        );

        return itemsWithProducts;
      } catch (err: any) {
        if (err.message === "DATABASE_URL_NOT_CONFIGURED") {
          return [];
        }
        throw err;
      }
    }),

  add: publicQuery
    .input(
      z.object({
        productId: z.number(),
        quantity: z.number().min(1).default(1),
        sessionId: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        const db = getDb();
        const userId = ctx.user?.id;

        // Check if item already exists in cart
        let existingItem;
        if (userId) {
          [existingItem] = await db
            .select()
            .from(cartItems)
            .where(
              and(
                eq(cartItems.userId, userId),
                eq(cartItems.productId, input.productId)
              )
            );
        } else if (input.sessionId) {
          [existingItem] = await db
            .select()
            .from(cartItems)
            .where(
              and(
                eq(cartItems.sessionId, input.sessionId),
                eq(cartItems.productId, input.productId)
              )
            );
        }

        if (existingItem) {
          // Update quantity
          await db
            .update(cartItems)
            .set({
              quantity: existingItem.quantity + input.quantity,
              updatedAt: new Date(),
            })
            .where(eq(cartItems.id, existingItem.id));
          
          return { success: true, action: "updated" };
        }

        // Insert new item
        await db.insert(cartItems).values({
          userId: userId || null,
          sessionId: input.sessionId || null,
          productId: input.productId,
          quantity: input.quantity,
        });

        return { success: true, action: "added" };
      } catch (err: any) {
        if (err.message === "DATABASE_URL_NOT_CONFIGURED") {
          return { success: true, action: "added" };
        }
        throw err;
      }
    }),

  updateQuantity: publicQuery
    .input(
      z.object({
        itemId: z.number(),
        quantity: z.number().min(1),
      })
    )
    .mutation(async ({ input }) => {
      try {
        const db = getDb();
        
        await db
          .update(cartItems)
          .set({
            quantity: input.quantity,
            updatedAt: new Date(),
          })
          .where(eq(cartItems.id, input.itemId));

        return { success: true };
      } catch (err: any) {
        if (err.message === "DATABASE_URL_NOT_CONFIGURED") {
          return { success: true };
        }
        throw err;
      }
    }),

  remove: publicQuery
    .input(z.object({ itemId: z.number() }))
    .mutation(async ({ input }) => {
      try {
        const db = getDb();
        
        await db.delete(cartItems).where(eq(cartItems.id, input.itemId));
        
        return { success: true };
      } catch (err: any) {
        if (err.message === "DATABASE_URL_NOT_CONFIGURED") {
          return { success: true };
        }
        throw err;
      }
    }),

  clear: publicQuery
    .input(z.object({ sessionId: z.string().optional() }).optional())
    .mutation(async ({ ctx, input }) => {
      try {
        const db = getDb();
        const userId = ctx.user?.id;

        if (userId) {
          await db.delete(cartItems).where(eq(cartItems.userId, userId));
        } else if (input?.sessionId) {
          await db.delete(cartItems).where(eq(cartItems.sessionId, input.sessionId));
        }

        return { success: true };
      } catch (err: any) {
        if (err.message === "DATABASE_URL_NOT_CONFIGURED") {
          return { success: true };
        }
        throw err;
      }
    }),

  count: publicQuery
    .input(z.object({ sessionId: z.string().optional() }).optional())
    .query(async ({ ctx, input }) => {
      try {
        const db = getDb();
        const userId = ctx.user?.id;

        let items;
        if (userId) {
          items = await db
            .select()
            .from(cartItems)
            .where(eq(cartItems.userId, userId));
        } else if (input?.sessionId) {
          items = await db
            .select()
            .from(cartItems)
            .where(eq(cartItems.sessionId, input.sessionId));
        } else {
          return 0;
        }

        return items.reduce((sum, item) => sum + item.quantity, 0);
      } catch (err: any) {
        if (err.message === "DATABASE_URL_NOT_CONFIGURED") {
          return 0;
        }
        throw err;
      }
    }),
});
