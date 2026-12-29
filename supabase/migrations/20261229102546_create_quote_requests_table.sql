/*
# Create quote_requests table

1. New Tables
- `quote_requests` — stores quote requests submitted through the dedicated "Request a Quote" page
  - `id` (uuid, primary key)
  - `name` (text, not null) — requester's full name
  - `company` (text, nullable) — requester's company
  - `email` (text, not null) — requester's email
  - `phone` (text, nullable) — requester's phone
  - `service_type` (text, not null) — one of: Paper Inputs, Industrial Raw Materials, Mineral Exports, Freight & Logistics, Other
  - `product_description` (text, not null) — free description of the products/materials
  - `quantity` (text, nullable) — quantity/volume/volume unit requested
  - `destination` (text, nullable) — delivery port/city or destination country
  - `incoterm` (text, nullable) — preferred trade term (FOB, CIF, EXW, etc.)
  - `target_date` (date, nullable) — target delivery / shipping date
  - `message` (text, nullable) — additional notes
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `quote_requests`.
- Grant INSERT to `anon` + `authenticated` on the form-filled columns only.
- Single INSERT-only policy: visitors can submit, but no public read/update/delete —
  quote requests are only visible to the company via the dashboard/service role.

3. Notes
- Single-tenant, no-auth website; matches the existing contact_inquiries pattern.
- CHECK constraint keeps service_type consistent with the form dropdown.
*/

CREATE TABLE IF NOT EXISTS quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  company text,
  email text NOT NULL,
  phone text,
  service_type text NOT NULL CHECK (service_type IN ('Paper Inputs', 'Industrial Raw Materials', 'Mineral Exports', 'Freight & Logistics', 'Other')),
  product_description text NOT NULL,
  quantity text,
  destination text,
  incoterm text,
  target_date date,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE quote_requests ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, company, email, phone, service_type, product_description, quantity, destination, incoterm, target_date, message) ON quote_requests TO anon, authenticated;

DROP POLICY IF EXISTS "Visitors can submit quote requests" ON quote_requests;
CREATE POLICY "Visitors can submit quote requests"
ON quote_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);
