import "dotenv/config";
import { Pool } from "pg";

export function getPool(): Pool {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error(
      "DATABASE_URL is not set. Copy .env.example to .env and start Postgres with: npm run db:up",
    );
  }
  return new Pool({ connectionString });
}
