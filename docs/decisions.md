# Decisions

Why things are the way they are. Read this before reopening a decision.
Newest first. One entry per decision; do not rewrite old entries, add a new
one that replaces them.

## Entry format

```
## YYYY-MM-DD: short title
Decision: what was decided, in one sentence.
Why: the reason, and what it costs.
Rejected: the alternatives considered and why they lost.
```

## Entries

## 2026-12-15: The login decides the role
Decision: the role comes from the logged in user; the role selector moves
from the header to the login page, where it fills in a test account.
Why: each user must see only the screens of their role. It costs one more
step to change role in a demo. It is not security: without a server the
password is not checked, and all the data is in the browser.
Rejected: keeping the selector in the header, because any user could switch
to another role.

## 2026-12-14: Props and emits from Status 1
Decision: components talk to each other through props and emits from
Status 1 on.
Why: the course support (chapter 1.3.3) and course 1 ask for them.
Rejected: leaving props and emits for a later status.

## 2026-12-14: No Playwright in Status 1
Decision: no browser tests in Status 1; "verified by tests" means bin/check
is green.
Why: course 2 installs Playwright with npm on the host, and course 4 forbids
that (everything runs in the container, Yarn only).
Rejected: installing Playwright with npm on the host.

## 2026-12-14: Test data in src/data/ until MySQL
Decision: the test data lives in src/data/, with the shape of the
«Esquema de datos» sheet, until MySQL arrives in Status 3.
Why: there is no server yet; keeping the shape of the data schema means the
screens will not change when the database replaces the files.
Rejected: a database or a server before Status 3.

## 2026-12-14: No router in Status 1
Decision: no Vue Router in Status 1; a role selector and a menu switch
screens with v-if.
Why: criterion 4 asks for it this way.
Rejected: Vue Router.

## 2026-12-14: Mobile mockups only for three screens
Decision: besides the desktop mockups, only «Animalele mele», «Programare
nouă» and «Programul zilei» have a mobile version (390 × 844, tab bar at the
bottom instead of the side menu).
Why: these are the screens most likely used on a phone (owner on the go,
doctor between consultations); drawing all 32 twice costs time.
Rejected: a mobile version of every screen.

## 2026-12-14: Clinic logo is a Flaticon icon
Decision: the logo is docs/mockups/pictures/Logo_veterinar.png ("Pet
friendly" icon by Magnific, Flaticon), credited in docs/mockups/README.md.
Why: Irina found the logo drawn from Excalidraw shapes not aesthetic. The
free licence requires the credit line to stay.
Rejected: a paw in a green circle and a heart with a paw, both drawn from
shapes.

## 2026-12-14: Mockup style: minimal, sage green, Helvetica
Decision: all mockups use Helvetica, clean lines (no hand-drawn look), a
pale sage background (#edf3ee) and a deep sage accent (#4f7d66); the full
rules are in .agents/skills/excalidraw-mockup/SKILL.md.
Why: Irina wanted a more elegant and formal look and a nicer pale green.
Excalidraw has no serif font, so Helvetica is the most formal choice.
Rejected: Excalifont (hand-drawn, too informal), the first turquoise green
(#eef6f4 with #2b8a6e).

## 2026-12-14: Mockups are Excalidraw files in docs/mockups/
Decision: every screen listed in docs/mockups/README.md has a
`<screen>.excalidraw` file there; shapes and text only, no code.
Why: Excalidraw files are plain JSON, so they live in Git next to the code
and open in the browser or in VS Code.
Rejected: none considered.

## 2026-12-01: One clinic only
Decision: the app serves a single clinic; no clinics table.
Why: keeps scheduling and stock simple for semester 1; a network can come later.
Rejected: a clinic network with cabinet_id on every table.
