import "dotenv/config";
import postgres from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static";
import type { Contract } from "./schema.d.js";
import contractJson from "./schema.json" with { type: "json" };

export const contract = contractFromJson<Contract>(contractJson);

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is missing. Check your .env file.");
}

export const db = postgres({
  contract,
});

await db.connect({
  url: databaseUrl,
});

export const prismaClient = db.orm.public;