# Asset Guidelines — CASE_001

Keep source masters and production exports separate. Asset approval and asset visibility are separate properties: an approved file may still be private.

## Asset classes and delivery
- **Public catalogue/UI assets:** approved cover art, public teaser portraits, interface illustrations and non-spoiler media. These may be placed in deployable public static assets after review.
- **Mission-gated evidence assets (`DEC-003`):** evidence documents, scene details or media accessible only after progression authorization. Store in private object storage and issue short-lived signed URLs only after server-side session authorization. Never include them in a public frontend build or public static directory.
- **Owner-only/source assets:** master script, answer keys, unreleased content, private working files and confidential prompts. Keep outside public content and deployment paths.

## Suggested working structure
These folders are organizational working locations, not a declaration that every file inside them is public:
- `assets/cases/CASE_001/characters/`
- `assets/cases/CASE_001/scenes/`
- `assets/cases/CASE_001/evidence/`
- `assets/cases/CASE_001/ui/`
- `assets/cases/CASE_001/audio/`

Never copy `evidence/` wholesale into frontend public directories. Do not store large binary media blobs directly inside relational tables.

## Manifest and approval
`ASSET_MANIFEST.csv` is an internal tracking manifest (not a public manifest). It must not contain private storage keys, signed URLs, secrets, or sensitive absolute local paths.

Controlled values:
- `visibility`: `public` | `mission_gated` | `owner_only`
- `storage_class`: `public_static` | `private_object` | `local_source_only`
- `status`: `TODO`, `GENERATED`, `REVISION`, `APPROVED`, `EXPORTED`

Do not mark an asset `APPROVED` unless visually reviewed against `CASE_001 v2.2` and the asset specification. An `APPROVED` mission-gated asset remains private.
