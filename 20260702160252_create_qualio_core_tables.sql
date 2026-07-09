/*
# Create QUALIO core tables (single-tenant, no auth)

1. Purpose
   This migration creates the core data tables for the QUALIO quality platform.
   The app is single-tenant (no sign-in screen in this build), so all tables
   use `TO anon, authenticated` policies — the anon-key frontend can read and
   write its own data.

2. New Tables
   - `courses` — Learning content (title, description, category, level, duration, lessons, rating, students, progress, thumbnail gradient).
   - `certificates` — Issued certificates (name, issuer, date, grade, certificate_id, status).
   - `inspections` — Inspection records (item, inspector, location, status, date, notes).
   - `community_posts` — Community feed posts (author, role, text, tags, likes, comments).

3. Security
   - RLS enabled on every table.
   - 4 policies per table (SELECT/INSERT/UPDATE/DELETE) scoped to `TO anon, authenticated`
     with `USING (true)` / `WITH CHECK (true)` because the data is intentionally
     shared/public in this single-tenant demo app.
*/

-- Courses table
CREATE TABLE IF NOT EXISTS courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  category text NOT NULL DEFAULT 'General',
  level text NOT NULL DEFAULT 'Beginner',
  duration text,
  lessons integer DEFAULT 0,
  rating numeric DEFAULT 0,
  students integer DEFAULT 0,
  progress integer DEFAULT 0,
  thumb_gradient text DEFAULT 'from-space-500 to-space-700',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE courses ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_courses" ON courses;
CREATE POLICY "anon_select_courses" ON courses FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_courses" ON courses;
CREATE POLICY "anon_insert_courses" ON courses FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_courses" ON courses;
CREATE POLICY "anon_update_courses" ON courses FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_courses" ON courses;
CREATE POLICY "anon_delete_courses" ON courses FOR DELETE
  TO anon, authenticated USING (true);

-- Certificates table
CREATE TABLE IF NOT EXISTS certificates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  certificate_id text UNIQUE NOT NULL,
  name text NOT NULL,
  issuer text NOT NULL DEFAULT 'QUALIO Academy',
  issue_date date,
  grade text DEFAULT 'Pass',
  status text DEFAULT 'verified',
  color_gradient text DEFAULT 'from-space-500 to-space-700',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE certificates ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_certificates" ON certificates;
CREATE POLICY "anon_select_certificates" ON certificates FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_certificates" ON certificates;
CREATE POLICY "anon_insert_certificates" ON certificates FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_certificates" ON certificates;
CREATE POLICY "anon_update_certificates" ON certificates FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_certificates" ON certificates;
CREATE POLICY "anon_delete_certificates" ON certificates FOR DELETE
  TO anon, authenticated USING (true);

-- Inspections table
CREATE TABLE IF NOT EXISTS inspections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  inspection_id text UNIQUE NOT NULL,
  item text NOT NULL,
  inspector text NOT NULL,
  location text,
  status text NOT NULL DEFAULT 'pending',
  inspection_date date,
  notes text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE inspections ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_inspections" ON inspections;
CREATE POLICY "anon_select_inspections" ON inspections FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_inspections" ON inspections;
CREATE POLICY "anon_insert_inspections" ON inspections FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_inspections" ON inspections;
CREATE POLICY "anon_update_inspections" ON inspections FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_inspections" ON inspections;
CREATE POLICY "anon_delete_inspections" ON inspections FOR DELETE
  TO anon, authenticated USING (true);

-- Community posts table
CREATE TABLE IF NOT EXISTS community_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  author text NOT NULL,
  role text NOT NULL DEFAULT 'Member',
  avatar text DEFAULT 'U',
  content text NOT NULL,
  tags text[] DEFAULT '{}',
  likes integer DEFAULT 0,
  comments integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE community_posts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_posts" ON community_posts;
CREATE POLICY "anon_select_posts" ON community_posts FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_posts" ON community_posts;
CREATE POLICY "anon_insert_posts" ON community_posts FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_posts" ON community_posts;
CREATE POLICY "anon_update_posts" ON community_posts FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_posts" ON community_posts;
CREATE POLICY "anon_delete_posts" ON community_posts FOR DELETE
  TO anon, authenticated USING (true);

-- Indexes for frequently queried columns
CREATE INDEX IF NOT EXISTS idx_courses_category ON courses(category);
CREATE INDEX IF NOT EXISTS idx_certificates_cert_id ON certificates(certificate_id);
CREATE INDEX IF NOT EXISTS idx_inspections_status ON inspections(status);
CREATE INDEX IF NOT EXISTS idx_posts_created_at ON community_posts(created_at DESC);
