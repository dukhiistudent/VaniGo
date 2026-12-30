import dotenv from "dotenv";
import { defineConfig } from "drizzle-kit";

dotenv.config({ path: ".env.local" });

if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not defined");

export default defineConfig({
  schema: "./db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  // Leave tables from the older version of the app alone.
  tablesFilter: ["vg_*"],
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
});
