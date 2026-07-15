import { drizzle } from "drizzle-orm/mysql2";
import { env } from "../lib/env";
import * as schema from "@db/schema";
import * as relations from "@db/relations";

const fullSchema = { ...schema, ...relations };

let instance: ReturnType<typeof drizzle<typeof fullSchema>> | null = null;

export function isDbAvailable(): boolean {
  return !!env.databaseUrl;
}

export function getDb() {
  if (!env.databaseUrl) {
    console.warn("[DB] DATABASE_URL is not configured. Falling back to mock data.");
    throw new Error("DATABASE_URL_NOT_CONFIGURED");
  }
  if (!instance) {
    instance = drizzle(env.databaseUrl, {
      mode: "planetscale",
      schema: fullSchema,
    });
  }
  return instance;
}
