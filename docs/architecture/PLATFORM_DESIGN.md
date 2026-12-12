# Platform Design — Multi-Case

Status: DRAFT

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
- Player-facing evidence is delivered only when unlocked for that session/player.
- Owner-only master script, answer key and hidden solution are never part of public assets or normal player API payloads.
- Mission pass and final accusation must be validated by trusted server-side logic.

## Multi-case model
Do not hardcode CASE_001 as the only case in the application. Use stable case identifiers and versioned case content. A single reusable game engine renders different case data.

## Multiplayer sequencing
- MVP should begin with Solo and Guest/Account persistence as approved by product scope.
- Local Group can be evaluated as a same-device/shared-session mode.
- Online Co-op requires room membership, synchronization, reconnect behavior and anti-cheat/server validation. Design the data model to allow it, but do not build realtime infrastructure until its MVP priority is approved.
