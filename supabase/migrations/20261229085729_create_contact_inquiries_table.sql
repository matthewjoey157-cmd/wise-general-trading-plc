/*
# Create contact_inquiries table

1. New Tables
- `contact_inquiries` — stores messages submitted through the website contact form
  - `id` (uuid, primary key)
  - `name` (text, not null) — sender's full name
  - `company` (text, nullable) — sender's company name
  - `email` (text, not null) — sender's email address
  - `phone` (text, nullable) — sender's phone number
  - `inquiry_type` (text, not null) — one of: Paper Inputs, Industrial Raw Materials, Mineral Exports, General Inquiry
  - `message` (text, not null) — the inquiry message body
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `contact_inquiries`.
- Grant INSERT to `anon` and `authenticated` only (website visitors submit without signing in).
- INSERT-only policy: visitors can submit an inquiry, but there is NO read, update, or delete
  policy for anon/authenticated, so submitted inquiries cannot be read, modified, or deleted
  through the website — only the company (via the service role / dashboard) can access them.

3. Notes
- Single-tenant, no-auth website: policies are scoped `TO anon, authenticated` for INSERT only.
- `inquiry_type` is constrained with a CHECK to keep values consistent with the form dropdown.
*/

CREATE TABLE IF NOT EXISTS contact_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  company text,
  email text NOT NULL,
  phone text,
  inquiry_type text NOT NULL CHECK (inquiry_type IN ('Paper Inputs', 'Industrial Raw Materials', 'Mineral Exports', 'General Inquiry')),
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_inquiries ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, company, email, phone, inquiry_type, message) ON contact_inquiries TO anon, authenticated;

DROP POLICY IF EXISTS "Visitors can submit inquiries" ON contact_inquiries;
CREATE POLICY "Visitors can submit inquiries"
ON contact_inquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);
