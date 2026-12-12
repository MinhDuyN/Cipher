# Assets

This directory is an asset working area. Folder location alone does not grant public visibility or permission to include a file in the frontend build. Classify every asset in `ASSET_MANIFEST.csv` before integration.

## CASE_001 working layout
- `cases/CASE_001/characters/`
- `cases/CASE_001/scenes/`
- `cases/CASE_001/evidence/`
- `cases/CASE_001/ui/`
- `cases/CASE_001/audio/`

## Delivery rules
- Only reviewed `public` assets (catalogue covers, public UI, approved public teasers) may enter public static hosting or frontend build output.
- Mission-gated evidence must be stored in private object storage and released only after server-side session authorization (`DEC-003`). Never copy `evidence/` wholesale into frontend public directories.
- Owner-only materials, master scripts and answer keys must never be stored in deployable public paths.
- Preserve original generated/source files outside deployable directories.

See `docs/design/ASSET_GUIDELINES.md` and `docs/product/CASE_CONTENT_SECURITY.md`.
