import "server-only";
import postgres from "postgres";

type Pool = ReturnType<typeof postgres>;

const development = globalThis as typeof globalThis & {
  whisperFeedDb?: Pool;
};

let productionPool: Pool | undefined;

export function getDb(): Pool {
  const url = process.env["DATABASE_URL"]?.trim();
  if (!url) {
    throw new Error("DATABASE_URL is required.");
  }

  const createPool = () => {
    try {
      return postgres(url, {
        prepare: false,
        debug: false,
        onnotice: () => {},
      });
    } catch {
      throw new Error("Could not configure PostgreSQL. Check DATABASE_URL.");
    }
  };

  // Keep the pool across Next.js development reloads.
  if (process.env.NODE_ENV === "development") {
    return (development.whisperFeedDb ??= createPool());
  }
  return (productionPool ??= createPool());
}
