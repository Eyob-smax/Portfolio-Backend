import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./generated/prisma/client.js";

let client: PrismaClient | undefined;

export const isDatabaseConfigured = () =>
  Boolean(process.env["DATABASE_URL"]?.trim());

/**
 * Connects on first use, so the assistant and the home page still work when no
 * database is configured. Only the routes that need one answer 503.
 */
export function database(): PrismaClient {
  const connectionString = process.env["DATABASE_URL"]?.trim();
  if (!connectionString) {
    throw Object.assign(new Error("No database is connected."), {
      statusCode: 503,
    });
  }
  client ??= new PrismaClient({ adapter: new PrismaPg({ connectionString }) });
  return client;
}
