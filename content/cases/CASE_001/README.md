# CASE_001 Content Directory

Reserved for **player-facing, structured content** once the CASE_001 v2.2 content schema and import pipeline are approved.

## Content separation rules
- **Player-facing public content** (catalogue teaser, approved pre-session introduction) may be prepared here once approved.
- **Session-gated player content** (unlocked missions, evidence payloads, endings) must never be imported wholesale into the frontend bundle; it must pass through a server-controlled delivery boundary.
- **Private Owner-only content** (Owner Master Script, answer keys, hidden culprit/motives, validation rules) must **never** be placed in this directory or any frontend-accessible path. Keep Owner-only files inside gitignored `private/` directories.
- **Draft vs. Published:** Track content lifecycle explicitly (`draft`, `review`, `published`, `archived`) and never invent missing CASE_001 v2.2 canon files.
