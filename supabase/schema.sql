-- ═══════════════════════════════════════════════════════════
-- VIGILANT IT SOLUTION — MIRACLE OS BILLING PLATFORM
-- Run this entire file in Supabase SQL Editor
-- ═══════════════════════════════════════════════════════════

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ─── Clients ────────────────────────────────────────────────
create table if not exists clients (
  id              uuid primary key default uuid_generate_v4(),
  auth_id         text unique,
  email           text unique not null,
  name            text,
  company         text,
  phone           text,
  employees       text,
  address         text,
  role            text not null default 'client' check (role in ('admin', 'client', 'visitor')),
  token_balance   numeric not null default 0,
  stripe_customer_id text,
  created_at      timestamptz default now()
);

-- ─── CRM Leads ──────────────────────────────────────────────
create table if not exists crm_leads (
  id          uuid primary key default uuid_generate_v4(),
  name        text not null,
  company     text not null,
  phone       text not null,
  employees   text,
  address     text,
  plan        text,
  zones       int,
  price       numeric,
  status      text not null default 'New Lead',
  notes       text,
  followed_up boolean default false,
  created_at  timestamptz default now()
);

-- ─── Subscriptions ──────────────────────────────────────────
create table if not exists subscriptions (
  id              uuid primary key default uuid_generate_v4(),
  client_id       uuid references clients(id),
  plan            text not null,
  zones           int,
  price           numeric,
  billing_cycle   text,
  status          text not null default 'active' check (status in ('active','cancelled','trial','past_due')),
  next_billing    date,
  stripe_sub_id   text,
  created_at      timestamptz default now()
);

-- ─── Invoices ───────────────────────────────────────────────
create table if not exists invoices (
  id          uuid primary key default uuid_generate_v4(),
  client_id   uuid references clients(id),
  amount      numeric not null,
  currency    text not null default 'USD',
  status      text not null default 'pending' check (status in ('paid','pending','overdue')),
  description text,
  pdf_url     text,
  sent_at     timestamptz,
  paid_at     timestamptz,
  created_at  timestamptz default now()
);

-- ─── Token Transactions ─────────────────────────────────────
create table if not exists token_transactions (
  id          uuid primary key default uuid_generate_v4(),
  client_id   uuid references clients(id),
  amount      int not null,
  type        text not null check (type in ('purchase','spend','refund')),
  description text,
  created_at  timestamptz default now()
);

-- ─── Support Tickets ────────────────────────────────────────
create table if not exists support_tickets (
  id          uuid primary key default uuid_generate_v4(),
  client_id   uuid references clients(id),
  subject     text not null,
  description text,
  priority    text default 'Medium' check (priority in ('Low','Medium','High','Critical')),
  status      text default 'Open' check (status in ('Open','In-Progress','Resolved','Closed')),
  created_at  timestamptz default now(),
  resolved_at timestamptz
);

-- ─── Row Level Security ─────────────────────────────────────
alter table clients            enable row level security;
alter table crm_leads          enable row level security;
alter table subscriptions      enable row level security;
alter table invoices           enable row level security;
alter table token_transactions enable row level security;
alter table support_tickets    enable row level security;

-- Clients can read/update their own row
create policy "Own client profile" on clients
  for all using (auth.uid()::text = auth_id);

-- Admin reads all clients
create policy "Admin reads all clients" on clients
  for select using (
    exists (select 1 from clients c where c.auth_id = auth.uid()::text and c.role = 'admin')
  );

-- CRM leads: only admin can read/write
create policy "Admin manages CRM" on crm_leads
  for all using (
    exists (select 1 from clients c where c.auth_id = auth.uid()::text and c.role = 'admin')
  );

-- Clients see own subscription
create policy "Own subscription" on subscriptions
  for select using (
    client_id in (select id from clients where auth_id = auth.uid()::text)
  );

-- Clients see own invoices
create policy "Own invoices" on invoices
  for select using (
    client_id in (select id from clients where auth_id = auth.uid()::text)
  );

-- Clients see own tokens
create policy "Own tokens" on token_transactions
  for select using (
    client_id in (select id from clients where auth_id = auth.uid()::text)
  );

-- Clients manage own tickets
create policy "Own tickets" on support_tickets
  for all using (
    client_id in (select id from clients where auth_id = auth.uid()::text)
  );

-- ─── Create Admin Account Row ───────────────────────────────
-- Run this AFTER creating the admin user via Supabase Auth
-- Replace 'YOUR_ADMIN_AUTH_ID' with the UUID from auth.users table
-- insert into clients (auth_id, email, name, company, role, token_balance)
-- values ('YOUR_ADMIN_AUTH_ID', 'admin@vigilantitsolution.com', 'Sovereign CDO', 'Vigilant IT Solution', 'admin', 999);

-- ═══════════════════════════════════════════════════════════
-- HOW TO SET UP:
-- 1. Go to supabase.com → Your Project → SQL Editor
-- 2. Paste this entire file and click RUN
-- 3. Go to Authentication → Providers → Enable Google
-- 4. Get Project URL + Anon Key from Settings → API
-- 5. Add to .env.local in your project
-- ═══════════════════════════════════════════════════════════


-- ════════════ System Settings (Stripe keys, etc.) ════════════
create table if not exists system_settings (
  key   text primary key,
  value text not null
);

alter table system_settings enable row level security;

-- Only admin role can manage settings, public can read publishable keys
create policy "Allow read for publishable keys" on system_settings
  for select using (key = 'NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY');

create policy "Admin manages all settings" on system_settings
  for all using (
    exists (
      select 1 from clients 
      where auth_id = auth.uid()::text and role = 'admin'
    )
  );
