# Platform Design — Multi-Case

Status: DRAFT (Reconciled with DEC-001 through DEC-003)

## Product shape
Cipher is a platform/catalogue; CASE_001 is one case inside it. Target approximately 5–10 cases.

## Core domains
- Catalogue: published cases, descriptions, cover art, estimated playtime, supported modes.
- Case Content: case version, characters, missions, evidence and player-facing narrative.
- Identity: guest session and registered account.
- Play Session: solo/group room, participants, current mission and session state.
- Progress: viewed evidence, answers, submissions, mission unlocks and ending state.
- Entitlements (future): free/paid access grants, plans and purchase records.
- Operations: moderation, content publication and audit trail (scope later).

## Content separation
- Public catalogue data can be delivered to the browser.
- Player-facing evidence is delivered only when unlocked for that session/player; mission-gated media protection belongs to the server layer (Backend chưa triển khai, đang thiết kế lại, `DEC-003`).
- Owner-only master script, answer key and hidden solution are never part of public assets or normal player API payloads.
- Mission pass and final accusation must be validated by trusted server-side logic.

## Multi-case model
Do not hardcode CASE_001 as the only case in the application. Use stable case identifiers and versioned case content. A single reusable game engine renders different case data.

## Multiplayer sequencing
- MVP supports Solo play for both Guest and Account users (`DEC-001`).
- Local Group and Online Co-op are explicitly deferred and are not part of MVP acceptance.
- Preserve only justified data-model extension points (e.g., `session_participants`); do not build multiplayer, realtime infrastructure, or room synchronization until explicitly approved.
