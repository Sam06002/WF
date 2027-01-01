import { readdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import postgres from "postgres";

const migrationDir = new URL("../db/migrations/", import.meta.url);
const envFile = fileURLToPath(new URL("../.env.local", import.meta.url));

// A transaction-scoped advisory lock serializes concurrent migration runners.
const lock = 637410231;

async function main() {
  try {
    process.loadEnvFile(envFile);
  } catch (error) {
    if (error.code !== "ENOENT") {
      console.error("Could not load .env.local.");
      process.exitCode = 1;
      return;
    }
  }

  const url = process.env.DATABASE_URL?.trim();
  if (!url) {
    console.error("DATABASE_URL is required. Set it in .env.local or the environment.");
    process.exitCode = 1;
    return;
  }

  let sql;
  try {
    const files = (await readdir(migrationDir))
      .filter((name) => /^\d+_[a-z0-9_]+\.sql$/.test(name))
      .sort();
    if (files.length === 0) throw new Error("No migrations found.");

    sql = postgres(url, {
      max: 1,
      prepare: false,
      debug: false,
      onnotice: () => {},
    });

    await sql.begin(async (tx) => {
      await tx`select pg_advisory_xact_lock(${lock})`;
      const [tracker] = await tx`
        select to_regclass('public.schema_migrations') is not null as exists
      `;
      if (!tracker.exists) {
        await tx`
          create table public.schema_migrations (
            filename text primary key
          )
        `;
        await tx`alter table public.schema_migrations enable row level security`;
      }
    });

    for (const filename of files) {
      const applied = await sql.begin(async (tx) => {
        await tx`select pg_advisory_xact_lock(${lock})`;
        const previous = await tx`
          select filename from public.schema_migrations where filename = ${filename}
        `;
        if (previous.length > 0) return false;

        await tx`set local search_path = public, pg_catalog`;
        const content = await readFile(new URL(filename, migrationDir), "utf8");
        await tx.unsafe(content).simple();
        await tx`
          insert into public.schema_migrations (filename) values (${filename})
        `;
        return true;
      });
      console.log(applied ? `Applied ${filename}` : `Already applied ${filename}`);
    }
  } catch (error) {
    // Driver errors may contain connection data or query text. Report only a safe code.
    const code = typeof error.code === "string" && /^[A-Z0-9_]{1,32}$/.test(error.code)
      ? ` (${error.code})`
      : "";
    console.error(`Migration failed${code}. Check database access and migration files.`);
    process.exitCode = 1;
  } finally {
    if (sql) {
      try {
        await sql.end({ timeout: 5 });
      } catch {
        console.error("Could not close the migration connection.");
        process.exitCode = 1;
      }
    }
  }
}

await main();
