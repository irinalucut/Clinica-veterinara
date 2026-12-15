# State

The agent reads this file first, in every session. Keep it short and current:
it replaces "what were we doing?" at the start of each conversation.

Update it at the end of a work session. Delete what is finished.

## In progress

- The mockups are done: 32 desktop screens and 3 mobile versions in
  docs/mockups/ (list and links in docs/mockups/README.md).
- The app has the login (docs/specs/login.md), the menu per role
  (Proprietar, Medic, Recepție) and three screens: Animalele mele, Programare nouă, Programul zilei
  (one spec each in docs/specs/, plus meniu-roluri.md). Asistent and Admin
  can log in but have no screens yet. Next step: Irina tries the specs' behavior lines by
  hand, then commits and checks the GitHub Pages version.

## Open questions

- Add a mobile section to the excalidraw-mockup skill, so that new mobile
  mockups follow the same rules as the three that exist? Who answers: Irina.
- Playwright in the container: can it run there with Yarn, so that browser
  tests are possible after Status 1? Until then there are none
  (docs/decisions.md, 2026-12-14: No Playwright in Status 1).
  Who answers: Irina.
- package-lock.json is no longer committed, but the file is still in the
  project folder. Delete it? Who answers: Irina.

## Rejected proposals

Things the agent proposed and you refused. Writing them here stops the same
proposal from coming back in the next session.

Format: `- YYYY-MM-DD: the proposal; refused because … (docs/decisions.md, <entry>).`

- None yet.
