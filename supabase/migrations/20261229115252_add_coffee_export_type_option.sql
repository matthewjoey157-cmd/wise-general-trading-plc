/*
# Add Ethiopian Coffee Export to inquiry and quote type options

1. Modified Tables
- `contact_inquiries`: relax `inquiry_type` CHECK to also allow 'Coffee Export'
- `quote_requests`: relax `service_type` CHECK to also allow 'Coffee Export'

2. Security changes
- None. Existing RLS policies and grants are unchanged; INSERT-only for the public.

3. Notes
- The company profile confirms Ethiopian coffee export as a retained core activity,
  so both forms get a matching option. Values stay lowercase-hyphen-free display strings.
- Uses the DROP-then-recreate pattern so re-running is safe.
*/

ALTER TABLE contact_inquiries DROP CONSTRAINT IF EXISTS contact_inquiries_inquiry_type_check;
ALTER TABLE contact_inquiries ADD CONSTRAINT contact_inquiries_inquiry_type_check
CHECK (inquiry_type IN ('Paper Inputs', 'Industrial Raw Materials', 'Mineral Exports', 'Coffee Export', 'General Inquiry'));

ALTER TABLE quote_requests DROP CONSTRAINT IF EXISTS quote_requests_service_type_check;
ALTER TABLE quote_requests ADD CONSTRAINT quote_requests_service_type_check
CHECK (service_type IN ('Paper Inputs', 'Industrial Raw Materials', 'Mineral Exports', 'Coffee Export', 'Freight & Logistics', 'Other'));
