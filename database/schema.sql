-- Dental Point CRM future database schema (PostgreSQL / Supabase ready)

create table clinics (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  branch_name text,
  phone text,
  email text,
  address text,
  hours text,
  created_at timestamptz default now()
);

create table users (
  id uuid primary key default gen_random_uuid(),
  clinic_id uuid references clinics(id) on delete cascade,
  full_name text not null,
  email text unique not null,
  password_hash text not null,
  role text not null check (role in ('admin','dentist','receptionist','assistant')),
  is_active boolean default true,
  created_at timestamptz default now()
);

create table patients (
  id uuid primary key default gen_random_uuid(),
  clinic_id uuid references clinics(id) on delete cascade,
  full_name text not null,
  phone text not null,
  email text,
  gender text,
  date_of_birth date,
  address text,
  medical_notes text,
  treatment_interest text,
  balance numeric(12,2) default 0,
  created_at timestamptz default now()
);

create table leads (
  id uuid primary key default gen_random_uuid(),
  clinic_id uuid references clinics(id) on delete cascade,
  full_name text not null,
  phone text not null,
  email text,
  source text,
  service_interest text,
  package_interest text,
  status text not null,
  notes text,
  created_at timestamptz default now()
);

create table appointments (
  id uuid primary key default gen_random_uuid(),
  clinic_id uuid references clinics(id) on delete cascade,
  patient_id uuid references patients(id) on delete set null,
  lead_id uuid references leads(id) on delete set null,
  dentist_id uuid references users(id) on delete set null,
  appointment_date date not null,
  appointment_time text,
  appointment_type text,
  status text not null,
  notes text,
  created_at timestamptz default now()
);

create table packages (
  id uuid primary key default gen_random_uuid(),
  clinic_id uuid references clinics(id) on delete cascade,
  package_name text not null,
  price numeric(12,2) not null,
  details text,
  is_active boolean default true,
  created_at timestamptz default now()
);

create table deals (
  id uuid primary key default gen_random_uuid(),
  clinic_id uuid references clinics(id) on delete cascade,
  deal_name text not null,
  description text,
  valid_from date,
  valid_to date,
  discount_text text,
  is_active boolean default true,
  created_at timestamptz default now()
);

create table invoices (
  id uuid primary key default gen_random_uuid(),
  clinic_id uuid references clinics(id) on delete cascade,
  patient_id uuid references patients(id) on delete cascade,
  invoice_number text unique not null,
  total_amount numeric(12,2) not null,
  paid_amount numeric(12,2) default 0,
  due_amount numeric(12,2) default 0,
  status text not null,
  issued_at timestamptz default now()
);
