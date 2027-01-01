import { spawnSync } from "node:child_process";
import postgres from "postgres";
import { expect, it } from "vitest";

const testUrl = process.env["WF_TEST_DATABASE_URL"];
const expectedTables = [
  "accounts",
  "invite_codes",
  "likes",
  "mod_actions",
  "posts",
  "reports",
  "schema_migrations",
  "sessions",
];

function migrate(url: string) {
  return spawnSync(process.execPath, ["scripts/migrate.mjs"], {
    encoding: "utf8",
    env: { ...process.env, DATABASE_URL: url },
    timeout: 20_000,
  });
}

it("fails clearly without DATABASE_URL", () => {
  const result = migrate("");
  expect(result.status).toBe(1);
  expect(result.stderr).toContain("DATABASE_URL is required");
  expect(result.stdout).toBe("");
});

it.skipIf(!testUrl)("applies once to an empty disposable database and enables RLS", async () => {
  const sql = postgres(testUrl!, { prepare: false, onnotice: () => {} });
  try {
    const tables = () => sql<{ name: string; rls: boolean }[]>`
      select c.relname as name, c.relrowsecurity as rls
      from pg_class c join pg_namespace n on c.relnamespace = n.oid
      where n.nspname = 'public' and c.relkind = 'r'
      order by c.relname
    `;
    // Refuse to run migrations against any non-empty test schema.
    expect(await tables()).toEqual([]);

    const first = migrate(testUrl!);
    expect(first.status).toBe(0);
    expect(first.stdout).toContain("Applied 001_init.sql");
    expect(await tables()).toEqual(expectedTables.map((name) => ({ name, rls: true })));

    const second = migrate(testUrl!);
    expect(second.status).toBe(0);
    expect(second.stdout).toContain("Already applied 001_init.sql");
    expect(await tables()).toEqual(expectedTables.map((name) => ({ name, rls: true })));
    expect(await sql`select filename from public.schema_migrations`).toEqual([
      { filename: "001_init.sql" },
    ]);
  } finally {
    await sql.end();
  }
}, 60_000);
