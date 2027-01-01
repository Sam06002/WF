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
