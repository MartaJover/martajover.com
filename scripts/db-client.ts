import "dotenv/config";
import pg from "pg";

const { Pool } = pg;

export function getPool(): pg.Pool {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error(
      "DATABASE_URL is not set. Copy .env.example to .env and start Postgres with: npm run db:up",
    );
  }
  return new Pool({ connectionString });
}
