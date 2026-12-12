# Asset Guidelines — CASE_001

Keep source masters and production exports separate. Only reviewed/approved optimized exports belong in deployable public assets.

Suggested production structure:
- `assets/cases/CASE_001/characters/`
- `assets/cases/CASE_001/scenes/`
- `assets/cases/CASE_001/evidence/`
- `assets/cases/CASE_001/ui/`
- `assets/cases/CASE_001/audio/`

For the first local prototype, approved and optimized files may be served as static public assets. Do not store large media in PostgreSQL. Consider object storage only when required.

Statuses: TODO, GENERATED, REVISION, APPROVED, EXPORTED.

Do not mark an asset APPROVED unless visually reviewed against CASE_001 v2.2 and the asset specification.
