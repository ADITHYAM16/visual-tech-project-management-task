-- ============================================================
-- VISUAL TECH – PROJECT MANAGEMENT SYSTEM
-- Supabase SQL Schema
-- Run this in: Supabase Dashboard → SQL Editor → New Query
-- ============================================================

-- ── 1. USERS TABLE ──────────────────────────────────────────
-- Extends Supabase auth.users with app-level profile data
create table if not exists public.users (
  id            uuid primary key references auth.users(id) on delete cascade,
  full_name     text not null,
  email         text not null unique,
  role          text not null check (role in ('admin', 'manager', 'developer')),
  employee_id   text unique,
  profile_image text,
  account_status text not null default 'active' check (account_status in ('active', 'inactive')),
  two_fa_enabled boolean not null default false,
  last_active   timestamptz default now(),
  created_at    timestamptz not null default now()
);

-- ── 2. PROJECTS TABLE ───────────────────────────────────────
create table if not exists public.projects (
  id                  uuid primary key default gen_random_uuid(),
  project_name        text not null,
  description         text,
  project_manager_id  uuid references public.users(id) on delete set null,
  status              text not null default 'Planning' check (status in ('Planning','In Progress','Completed','Archived')),
  progress            integer not null default 0 check (progress between 0 and 100),
  start_date          date,
  deadline            text,
  team_size           integer not null default 0,
  created_at          timestamptz not null default now()
);

-- ── 3. PROJECT MEMBERS TABLE ────────────────────────────────
create table if not exists public.project_members (
  id          uuid primary key default gen_random_uuid(),
  project_id  uuid not null references public.projects(id) on delete cascade,
  user_id     uuid not null references public.users(id) on delete cascade,
  assigned_at timestamptz not null default now(),
  unique(project_id, user_id)
);

-- ── 4. TASKS TABLE ──────────────────────────────────────────
create table if not exists public.tasks (
  id          uuid primary key default gen_random_uuid(),
  task_title  text not null,
  description text,
  project_id  uuid references public.projects(id) on delete cascade,
  assigned_to uuid references public.users(id) on delete set null,
  created_by  uuid references public.users(id) on delete set null,
  priority    text not null default 'Medium' check (priority in ('Low','Medium','High')),
  status      text not null default 'Pending' check (status in ('Pending','In Progress','In Review','Completed','Overdue')),
  start_date  date,
  due_date    text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- ── 5. MILESTONES TABLE ─────────────────────────────────────
create table if not exists public.milestones (
  id          uuid primary key default gen_random_uuid(),
  project_id  uuid references public.projects(id) on delete cascade,
  title       text not null,
  description text,
  target_date text,
  status      text not null default 'Planning' check (status in ('Planning','In Progress','Completed')),
  progress    integer not null default 0 check (progress between 0 and 100),
  created_at  timestamptz not null default now()
);

-- ── 6. NOTIFICATIONS TABLE ──────────────────────────────────
create table if not exists public.notifications (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references public.users(id) on delete cascade,
  title       text not null,
  message     text not null,
  type        text not null default 'info' check (type in ('assignment','deadline','overdue','project','info')),
  read_status boolean not null default false,
  created_at  timestamptz not null default now()
);

-- ── 7. ACTIVITY LOGS TABLE ──────────────────────────────────
create table if not exists public.activity_logs (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid references public.users(id) on delete set null,
  action      text not null,
  entity_type text,
  entity_id   uuid,
  created_at  timestamptz not null default now()
);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

alter table public.users           enable row level security;
alter table public.projects        enable row level security;
alter table public.project_members enable row level security;
alter table public.tasks           enable row level security;
alter table public.milestones      enable row level security;
alter table public.notifications   enable row level security;
alter table public.activity_logs   enable row level security;

-- Helper: get current user's role
create or replace function public.current_user_role()
returns text language sql stable security definer as $$
  select role from public.users where id = auth.uid();
$$;

-- USERS: anyone authenticated can read; only admin can write
create policy "users_select" on public.users for select to authenticated using (true);
create policy "users_insert" on public.users for insert to authenticated with check (public.current_user_role() = 'admin');
create policy "users_update" on public.users for update to authenticated using (
  auth.uid() = id or public.current_user_role() = 'admin'
);
create policy "users_delete" on public.users for delete to authenticated using (public.current_user_role() = 'admin');

-- PROJECTS: all authenticated can read; admin/manager can write
create policy "projects_select" on public.projects for select to authenticated using (true);
create policy "projects_insert" on public.projects for insert to authenticated with check (
  public.current_user_role() in ('admin','manager')
);
create policy "projects_update" on public.projects for update to authenticated using (
  public.current_user_role() in ('admin','manager')
);
create policy "projects_delete" on public.projects for delete to authenticated using (
  public.current_user_role() = 'admin'
);

-- PROJECT MEMBERS: all authenticated can read
create policy "pm_select" on public.project_members for select to authenticated using (true);
create policy "pm_write"  on public.project_members for all to authenticated using (
  public.current_user_role() in ('admin','manager')
);

-- TASKS: all authenticated can read; admin/manager can create; developer can update own tasks
create policy "tasks_select" on public.tasks for select to authenticated using (true);
create policy "tasks_insert" on public.tasks for insert to authenticated with check (
  public.current_user_role() in ('admin','manager')
);
create policy "tasks_update" on public.tasks for update to authenticated using (
  public.current_user_role() in ('admin','manager') or assigned_to = auth.uid()
);
create policy "tasks_delete" on public.tasks for delete to authenticated using (
  public.current_user_role() in ('admin','manager')
);

-- MILESTONES: all authenticated can read; admin/manager can write
create policy "milestones_select" on public.milestones for select to authenticated using (true);
create policy "milestones_write"  on public.milestones for all to authenticated using (
  public.current_user_role() in ('admin','manager')
);

-- NOTIFICATIONS: users see only their own
create policy "notif_select" on public.notifications for select to authenticated using (user_id = auth.uid());
create policy "notif_update" on public.notifications for update to authenticated using (user_id = auth.uid());
create policy "notif_insert" on public.notifications for insert to authenticated with check (
  public.current_user_role() in ('admin','manager')
);

-- ACTIVITY LOGS: all authenticated can read; system inserts
create policy "activity_select" on public.activity_logs for select to authenticated using (true);
create policy "activity_insert" on public.activity_logs for insert to authenticated with check (true);

-- ============================================================
-- REALTIME: enable for live updates
-- ============================================================
alter publication supabase_realtime add table public.projects;
alter publication supabase_realtime add table public.tasks;
alter publication supabase_realtime add table public.users;
alter publication supabase_realtime add table public.activity_logs;
alter publication supabase_realtime add table public.notifications;

-- ============================================================
-- SEED DATA
-- NOTE: Create auth users first via Supabase Dashboard →
-- Authentication → Users → Add User, then run this seed.
-- Replace the UUIDs below with the actual auth.users IDs.
-- ============================================================

-- After creating auth users, insert their profiles:
-- insert into public.users (id, full_name, email, role, employee_id, two_fa_enabled, account_status)
-- values
--   ('<admin-auth-uuid>',   'Ananya Sharma', 'admin@visualtech.io',     'admin',     'EMP-001', true,  'active'),
--   ('<manager-auth-uuid>', 'Adithya Rao',   'pm@visualtech.io',        'manager',   'EMP-014', true,  'active'),
--   ('<dev1-auth-uuid>',    'Riya Menon',    'developer@visualtech.io', 'developer', 'EMP-021', false, 'active'),
--   ('<dev2-auth-uuid>',    'Karan Patel',   'karan@visualtech.io',     'developer', 'EMP-022', true,  'active'),
--   ('<dev3-auth-uuid>',    'Priya Nair',    'priya@visualtech.io',     'developer', 'EMP-023', false, 'inactive');
