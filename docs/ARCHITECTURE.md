# WhisperFeed architecture (v1)

## 1. Goal and limits
One chronological feed for one office. Members join with a one-time code and post under a generated alias.
This is **pseudonymity**, not perfect anonymity: host logs, the office network, writing style and whoever controls the server can identify people. The privacy page must say so.

## 2. Baseline (checked 30 Dec 2026)
- Next.js 16.5.3 App Router, React 19, TypeScript, Tailwind 3.
- `npm ci && npm run build` passes.
- `pnpm install --frozen-lockfile` fails: `pnpm-lock.yaml` is stale.
- `npm run lint` fails: `next lint` no longer works.
- In production `/home` shows a 404 (development-only guard).
- Auth is fake: test users in client code, signup saves nothing.

## 3. Shape
Browser -> Server Components (read) and Server Actions (write) -> `lib/server/*` -> Postgres.

- Driver: `postgres` (postgres.js), plain SQL, no ORM. Tests: `vitest`.
- Supabase may host Postgres, as a **database only**: no Supabase Auth, no client SDK. With its transaction pooler set `prepare: false`.
- No `proxy.ts`, no auth context, no client-side session.
- Env (`.env.local`): `DATABASE_URL`, `INVITE_PEPPER` (32+ random bytes).

```
lib/server/db.ts         connection
lib/server/crypto.ts     hashing, random codes and tokens
lib/server/session.ts    cookie, requireAccount(), requireMod()
lib/server/accounts.ts   join, login, recover, logout
lib/server/posts.ts      feed, post, reply, like
lib/server/moderation.ts report, queue, decide
db/migrations/001_init.sql
scripts/migrate.mjs  make-codes.mjs  make-mod.mjs
```

## 4. Schema
```sql
create table accounts (
  id uuid primary key default gen_random_uuid(),
  alias text not null unique,
  password_hash text not null,
  recovery_hash text not null,
  role text not null default 'member' check (role in ('member','mod')),
  suspended boolean not null default false,
  failed_logins int not null default 0,
  locked_until timestamptz
);  -- deliberately no created_at
create table invite_codes (code_hash text primary key);
create table sessions (
  token_hash text primary key,
  account_id uuid not null references accounts(id) on delete cascade,
  expires_at timestamptz not null
);
create table posts (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid references posts(id),
  account_id uuid not null references accounts(id),
  body text not null check (char_length(body) between 1 and 500),
  status text not null default 'visible' check (status in ('visible','hidden','removed')),
  created_at timestamptz not null default now()
);
create index posts_feed on posts (created_at desc) where parent_id is null;
create index posts_replies on posts (parent_id, created_at);
create table likes (
  account_id uuid not null references accounts(id),
  post_id uuid not null references posts(id),
  primary key (account_id, post_id)
);
create table reports (
  account_id uuid not null references accounts(id),
  post_id uuid not null references posts(id),
  reason text not null check (reason in ('harassment','names_person','confidential','spam','other')),
  resolved boolean not null default false,
  created_at timestamptz not null default now(),
  primary key (account_id, post_id)
);
create table mod_actions (
  id bigint generated always as identity primary key,
  mod_id uuid not null references accounts(id),
  post_id uuid not null references posts(id),
  action text not null check (action in ('restore','remove','suspend')),
  created_at timestamptz not null default now()
);
-- Blocks Supabase's public Data API. The server's owner connection still works.
alter table accounts enable row level security;
alter table invite_codes enable row level security;
alter table sessions enable row level security;
alter table posts enable row level security;
alter table likes enable row level security;
alter table reports enable row level security;
alter table mod_actions enable row level security;
```
Replies are posts with a `parent_id`. One level only: the server rejects a reply to a reply.

## 5. Identity
- **Code:** 12 random characters from an alphabet without 0/O/1/I, shown `XXXX-XXXX-XXXX`. Store only HMAC-SHA256(`INVITE_PEPPER`, normalised code). `make-codes.mjs N` prints them once. HR shuffles and hands them out; no list of who got which.
- **Alias:** adjective + noun from fixed lists, with a shuffle button. The server rejects anything not on the lists. No free text.
- **Join** (one transaction): `delete from invite_codes where code_hash = $1 returning 1`; no row means fail; insert account. A taken alias rolls back, so the code survives.
- **Password:** 12+ characters. `node:crypto` scrypt (N=16384, r=8, p=5, random 16-byte salt), compared with `timingSafeEqual`.
- **Recovery code:** shown once at join. Using it sets a new password, issues a new recovery code and ends all sessions.
- **Lockout:** 5 failures on an alias locks it for 1 minute (login and recovery). Same error for unknown alias and wrong password.
- **Session:** random 32-byte token in cookie `wf_session` (HttpOnly, Secure in production, SameSite=Lax, 7 days). Database holds its SHA-256.

## 6. Feed
- `getFeed(viewerId)` returns the existing `Post[]` shape in `lib/feed/model.ts`, so feed components stay mostly unchanged.
- Latest 50 visible top-level posts with visible replies, like count and `liked`. Never send account ids to the browser.
- Writes are Server Actions that validate on the server, then `revalidatePath('/home')`.
- Limit per account: 5 posts or replies a minute, 30 an hour.
- No realtime in v1.

## 7. Moderation
- Report a post or reply with a reason. One per account per post.
- In one transaction, lock the post, add the report, and hide it at 3 unresolved reports.
- `/mod` (mods only) shows text, alias, reasons and counts, never who reported.
- Restore: visible, reports resolved. Remove: `removed`, reports resolved. Suspend: flag the author and delete their sessions; a mod can't suspend themselves.
- Log each action in `mod_actions`. No hard deletes until legal confirms retention.
- `/rules` shows the rules and the grievance contact. Legal must confirm duties and response times before launch.

## 8. Pages
`/join`, `/login`, `/recover`, `/home`, `/mod`, `/rules`, `/privacy`. `/` redirects to `/home`; signed-out visitors go to `/login`. Only join, login, recover, rules and privacy are public.

## 9. Headers
`Referrer-Policy: no-referrer`, `X-Content-Type-Options: nosniff`, `Content-Security-Policy: frame-ancestors 'none'`.

## 10. Later
Hosting choice, pagination, polls, "same here", "solved", expiring posts.
