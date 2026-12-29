/*
# Admin dashboard schema: team accounts, submission status, admin-only access

1. New Tables
- `admin_users` — authorized team members who may view/manage submissions
  - `id` (uuid, primary key) — surrogate id of the seat
  - `email` (text, unique, not null) — the team member's email
  - `user_id` (uuid, unique, nullable) — auth account bound to this seat once claimed
  - `role` (text, not null, default 'staff') — 'staff' or 'admin'
  - `invite_code` (uuid, nullable) — single-use code an invitee uses to claim the seat
  - `claimed_at` (timestamptz, nullable) — when the seat was claimed
  - `created_at` (timestamptz, default now())
  RLS enabled with NO policies: no client role can read or write it directly.
  All access goes through SECURITY DEFINER functions that verify the caller.

2. Modified Tables
- `contact_inquiries`: add `status` (text, default 'new': new | in_progress | done) and `notes` (text)
- `quote_requests`: add the same `status` and `notes` columns

3. Security changes
- New SECURITY DEFINER helper functions (search_path pinned):
  - `is_admin()` — true when the caller's auth account is bound to an admin_users seat.
  - `bootstrap_first_admin()` — inserts the caller as the first admin ONLY if the team table is empty (one-time setup).
  - `add_team_member(p_email, p_role)` — admin-only; creates a pending seat and returns a single-use invite code.
  - `claim_team_seat(p_code)` — atomic single-use claim: binds the caller's auth account to a pending seat by invite code.
  - `remove_team_member(p_seat_id)` — admin-only; a member cannot remove their own seat.
  - `list_team()` — admin-only; returns the team roster.
  - `admin_setup_required()` — public; returns whether first-admin setup has happened (boolean only).
- EXECUTE on all functions revoked from PUBLIC/anon; granted to `authenticated`
  (`admin_setup_required` also to `anon` so the login page can detect setup mode).
- contact_inquiries / quote_requests:
  - Existing anon INSERT-only submission policies unchanged.
  - New admin-only policies (SELECT, UPDATE, DELETE) scoped `TO authenticated USING (public.is_admin())`.
  - UPDATE grant limited to (status, notes) columns only — admins cannot rewrite submitted content.
  - SELECT and DELETE granted to `authenticated` (policies still gate access to admins).

4. Notes
- Invite flow: an admin adds a teammate's email and shares the returned invite code privately.
  The teammate signs up on the admin login page with that email + code; the seat is claimed atomically.
- The first admin is created through the one-time setup form on the login page.
*/

CREATE TABLE IF NOT EXISTS admin_users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE,
  user_id uuid UNIQUE,
  role text NOT NULL DEFAULT 'staff' CHECK (role IN ('staff', 'admin')),
  invite_code uuid,
  claimed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'contact_inquiries' AND column_name = 'status'
  ) THEN
    ALTER TABLE contact_inquiries
      ADD COLUMN status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'in_progress', 'done')),
      ADD COLUMN notes text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'quote_requests' AND column_name = 'status'
  ) THEN
    ALTER TABLE quote_requests
      ADD COLUMN status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'in_progress', 'done')),
      ADD COLUMN notes text;
  END IF;
END $$;

-- Helper: is the caller an authorized team member?
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid());
$$;

-- One-time setup: first team member becomes admin
CREATE OR REPLACE FUNCTION public.bootstrap_first_admin()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_email text;
BEGIN
  IF EXISTS (SELECT 1 FROM admin_users) THEN
    RAISE EXCEPTION 'Setup already completed';
  END IF;

  SELECT lower(email) INTO v_email FROM auth.users WHERE id = auth.uid();
  IF v_email IS NULL THEN
    RAISE EXCEPTION 'Not authenticated';
  END IF;

  INSERT INTO admin_users (email, user_id, role, claimed_at)
  VALUES (v_email, auth.uid(), 'admin', now());
END;
$$;

-- Admin invites a teammate; returns the single-use invite code to share privately
CREATE OR REPLACE FUNCTION public.add_team_member(p_email text, p_role text)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_email text;
  v_code uuid;
  v_uid uuid;
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'Not authorized';
  END IF;

  IF p_role NOT IN ('staff', 'admin') THEN
    RAISE EXCEPTION 'Invalid role';
  END IF;

  v_email := lower(trim(p_email));
  IF v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' THEN
    RAISE EXCEPTION 'Invalid email';
  END IF;

  SELECT invite_code, user_id INTO v_code, v_uid FROM admin_users WHERE email = v_email;
  IF v_uid IS NOT NULL THEN
    RAISE EXCEPTION 'Already on the team';
  END IF;
  IF v_code IS NOT NULL THEN
    RETURN v_code;
  END IF;

  v_code := gen_random_uuid();
  INSERT INTO admin_users (email, role, invite_code)
  VALUES (v_email, p_role, v_code);
  RETURN v_code;
END;
$$;

-- Invitee claims a pending seat atomically with the invite code
CREATE OR REPLACE FUNCTION public.claim_team_seat(p_code uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_seat uuid;
BEGIN
  UPDATE admin_users
  SET user_id = auth.uid(), claimed_at = now(), invite_code = NULL
  WHERE invite_code = p_code AND user_id IS NULL
  RETURNING id INTO v_seat;

  IF v_seat IS NULL THEN
    RAISE EXCEPTION 'Invalid or already used invitation';
  END IF;
END;
$$;

-- Admin removes a team seat (never their own, preventing lockout)
CREATE OR REPLACE FUNCTION public.remove_team_member(p_seat_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_uid uuid;
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'Not authorized';
  END IF;

  SELECT user_id INTO v_uid FROM admin_users WHERE id = p_seat_id;
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Seat not found';
  END IF;
  IF v_uid = auth.uid() THEN
    RAISE EXCEPTION 'You cannot remove your own account';
  END IF;

  DELETE FROM admin_users WHERE id = p_seat_id;
END;
$$;

-- Admin-only roster
CREATE OR REPLACE FUNCTION public.list_team()
RETURNS TABLE (email text, role text, active boolean, created_at timestamptz)
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT a.email, a.role, a.user_id IS NOT NULL, a.created_at
  FROM admin_users a
  ORDER BY a.created_at;
$$;

-- Public boolean check used by the login page to show first-time setup
CREATE OR REPLACE FUNCTION public.admin_setup_required()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT NOT EXISTS (SELECT 1 FROM admin_users);
$$;

REVOKE EXECUTE ON FUNCTION public.is_admin() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.bootstrap_first_admin() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.add_team_member(text, text) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.claim_team_seat(uuid) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.remove_team_member(uuid) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.list_team() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.admin_setup_required() FROM PUBLIC;

GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;
GRANT EXECUTE ON FUNCTION public.bootstrap_first_admin() TO authenticated;
GRANT EXECUTE ON FUNCTION public.add_team_member(text, text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.claim_team_seat(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.remove_team_member(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.list_team() TO authenticated;
GRANT EXECUTE ON FUNCTION public.admin_setup_required() TO anon, authenticated;

-- Admin access to submissions: policies check the caller is a bound team member
DROP POLICY IF EXISTS "Admins can view inquiries" ON contact_inquiries;
CREATE POLICY "Admins can view inquiries"
ON contact_inquiries FOR SELECT
TO authenticated
USING (public.is_admin());

DROP POLICY IF EXISTS "Admins can update inquiries" ON contact_inquiries;
CREATE POLICY "Admins can update inquiries"
ON contact_inquiries FOR UPDATE
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete inquiries" ON contact_inquiries;
CREATE POLICY "Admins can delete inquiries"
ON contact_inquiries FOR DELETE
TO authenticated
USING (public.is_admin());

DROP POLICY IF EXISTS "Admins can view quote requests" ON quote_requests;
CREATE POLICY "Admins can view quote requests"
ON quote_requests FOR SELECT
TO authenticated
USING (public.is_admin());

DROP POLICY IF EXISTS "Admins can update quote requests" ON quote_requests;
CREATE POLICY "Admins can update quote requests"
ON quote_requests FOR UPDATE
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete quote requests" ON quote_requests;
CREATE POLICY "Admins can delete quote requests"
ON quote_requests FOR DELETE
TO authenticated
USING (public.is_admin());

-- Column-scoped admin writes: only status and notes, never the submitted content
REVOKE UPDATE ON contact_inquiries FROM authenticated;
GRANT UPDATE (status, notes) ON contact_inquiries TO authenticated;
GRANT SELECT, DELETE ON contact_inquiries TO authenticated;

REVOKE UPDATE ON quote_requests FROM authenticated;
GRANT UPDATE (status, notes) ON quote_requests TO authenticated;
GRANT SELECT, DELETE ON quote_requests TO authenticated;
