import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { orders, orderItems } from "@db/schema";

export const orderRouter = createRouter({
  create: publicQuery
    .input(
      z.object({
        name: z.string(),
        email: z.string().email(),
        shippingAddress: z.string(),
        zip: z.string(),
        paymentMethod: z.string(),
        items: z.array(
          z.object({
            productId: z.number(),
            quantity: z.number().min(1),
            price: z.number(),
          })
        ),
        total: z.number(),
        sessionId: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.user?.id;
      const orderNumber = `LCHE-${Math.floor(10000 + Math.random() * 90000)}-${new Date().getFullYear()}`;

      try {
        const db = getDb();

        // Perform inserts as a transaction
        const result = await db.transaction(async (tx) => {
          // 1. Insert into orders
          const [newOrder] = await tx.insert(orders).values({
            userId: userId || null,
            sessionId: input.sessionId || null,
            total: input.total.toFixed(2),
            status: "pending",
            shippingAddress: `${input.name}\n${input.email}\n${input.shippingAddress}\nZIP: ${input.zip}\nPayment: ${input.paymentMethod}`,
          });

          const orderId = newOrder.insertId;

          // 2. Insert order items
          for (const item of input.items) {
            await tx.insert(orderItems).values({
              orderId,
              productId: item.productId,
              quantity: item.quantity,
              price: item.price.toFixed(2),
            });
          }

          return { orderId };
        });

        return {
          success: true,
          orderId: result.orderId,
          orderNumber,
          message: "Order placed successfully (DB saved).",
        };
      } catch (err: any) {
        if (err.message === "DATABASE_URL_NOT_CONFIGURED") {
          console.warn(`[OrderRouter] DATABASE_URL not configured. Order ${orderNumber} processed locally (mock mode).`);
          return {
            success: true,
            orderId: Math.floor(1000 + Math.random() * 9000),
            orderNumber,
            message: "Order placed successfully (Mock dev mode).",
          };
        }
        console.error("[OrderRouter] Failed to place order:", err);
        throw err;
      }
    }),
});
