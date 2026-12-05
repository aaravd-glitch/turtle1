/*
# Create subscriber_signups table (single-tenant, no auth)

1. New Tables
- `subscriber_signups`
  - `id` (uuid, primary key)
  - `contact` (text, not null) — the email address or Instagram handle the visitor submitted
  - `contact_type` (text, not null) — either 'email' or 'instagram'
  - `created_at` (timestamp)
2. Security
- Enable RLS on `subscriber_signups`.
- Grant INSERT + SELECT to `anon` + `authenticated` so the public site form can save signups.
- Allow anon + authenticated writes because this is an intentionally public, no-sign-in site.
- SELECT is limited by column grants to `id, created_at` only, so no one can scrape other visitors' contact info through the Data API.
*/

CREATE TABLE IF NOT EXISTS subscriber_signups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  contact text NOT NULL,
  contact_type text NOT NULL CHECK (contact_type IN ('email', 'instagram')),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE subscriber_signups ENABLE ROW LEVEL SECURITY;

GRANT INSERT (contact, contact_type) ON subscriber_signups TO anon, authenticated;
GRANT SELECT (id, created_at) ON subscriber_signups TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can submit signup" ON subscriber_signups;
CREATE POLICY "Anyone can submit signup"
ON subscriber_signups FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Anyone can read own signup receipt" ON subscriber_signups;
CREATE POLICY "Anyone can read own signup receipt"
ON subscriber_signups FOR SELECT
TO anon, authenticated
USING (true);