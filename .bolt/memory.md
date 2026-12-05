# Project memory

## Product intent & audience

- Marketing/site for **The T.U.R.T.L.E.** — a community/personal-growth collective focused on exploring, creating, learning, and taking small steps ("one ripple into a tide" tagline).
- Audience: people looking to explore ideas and step out of their comfort zone; casual, community-oriented.
- Core sections: Hero (logo + tagline), About (mission text), Be an Active Member (CTA to Google Form `forms.gle/oEESAbgV5xP1rbwCA`), Events, Get Notified.
- Get Notified accepts **either an email or an @Instagram handle** in a single field; submissions stored via the project's database client.
- Events: 1 event completed so far; status shown as "Completed." Photos/after-videos live in a Google Drive folder; the **two Drive videos are embedded via Drive's public preview player** (file IDs `1201.mp4`, `1204.mp4`), with a link to the full album.

## Brand personality & voice

- Values-driven but grounded: impact through small actions, not grandiose "change the world" claims.
- Themes to echo: ripple/tide metaphor, small steps, exploring, creating, doing.
- Warm, encouraging, community-first tone.

## Visual design & UX direction

- Custom theme with distinct fonts (not default system stack), styled for a non-cookie-cutter look per `.bolt/prompt`.
- **User-supplied logo image is now the canonical mark everywhere**: navigation, hero, footer, browser tab (favicon), and social preview images — replaces the earlier code-drawn turtle placeholder.
- Highlights section keywords (Explore / Ideas / Create / Small Steps) in About.
- Section-based single-page layout: navbar → hero → about → member → events → notify.
- Notify field detects email vs Instagram handle format; shows a confirmation message on success.

## Decisions, constraints & rationale

- Drive videos use Google Drive's built-in player → **the Drive folder must remain shared as "anyone with the link."**
- Database client set up for notify submissions; environment variables required for DB connection (verified during build).
- Build passes (including type-check); a prior dev-server import error was resolved by the `@/` alias config becoming active — use `@/` aliases per `.bolt/prompt`.
- Logo is shared as a single reusable image asset to keep header/hero/footer/favicon/social previews consistent.

## Open questions & assumptions

- Drive embedding depends on folder sharing permissions staying public; direct video hosting is an alternative if reliability is an issue.
- "We constantly update about events" implies future events section updates; no event schema/admin flow beyond current static content yet.