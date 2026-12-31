import { Pool } from "pg";

const globalForDb = globalThis as unknown as { pintuAcehPool?: Pool };

export function getPool(): Pool {
  if (globalForDb.pintuAcehPool) {
    return globalForDb.pintuAcehPool;
  }

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL belum diatur.");
  }

  const pool = new Pool({ connectionString });
  globalForDb.pintuAcehPool = pool;
  return pool;
}
