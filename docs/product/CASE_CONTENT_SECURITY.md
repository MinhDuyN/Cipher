# Case Content Security

## Content classes
1. Public catalogue metadata.
2. Player-facing case introduction.
3. Mission-gated evidence and dialogue.
4. Player/session progress and submissions.
5. Owner-only master script, answer key, hidden culprit, hidden motives and ending logic.

## Security requirements
- Never ship owner-only content in frontend bundles, static assets, source maps or public repository directories.
- Never send locked evidence to the client and merely hide it with CSS.
- Use trusted server-side validation for mission pass, answer evaluation and evidence requirements.
- Apply database row-level security and authorization checks; do not rely on frontend route guards.
- Avoid exposing answers in logs, analytics, error messages or debug endpoints.
- Keep secrets out of Git and browser environment variables.
- Public client keys may be used only as designed by the provider; service-role/secret keys must remain server-side.

CASE_001 v2.2 Final Production Lock is the canon. Implementation discrepancies must be reported, not silently reconciled.
