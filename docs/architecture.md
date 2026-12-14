# Architecture

How the main parts connect. Read this before adding a module or changing how
parts talk to each other. Describe the shape, not every file.

## Parts

- index.html: the single HTML page; loads src/main.js.
- src/main.js: creates the Vue app, loads the global CSS and mounts App.vue on #app.
- src/App.vue: the root component; holds the current role and the current
  screen, and decides what is shown on the page.
- src/components/: Vue components: one per screen of docs/mockups/, plus the
  shared parts (header, role menu). Today only HelloWorld.vue, from the Vite
  starter.
- src/data/: test data (not created yet; see Data below).
- src/style.css: global styles; Tailwind CSS 4 is loaded here.
- src/assets/: images imported by the components (bundled by Vite).
- public/: static files copied as they are (favicon.svg, icons.svg).
- .github/workflows/static.yml: builds the app and deploys it to GitHub Pages.

## How they connect

Everything runs in the browser; there is no server and no API.
index.html → src/main.js → App.vue → components, through Vue component imports.

There is no router (docs/decisions.md, 2026-12-14: No router in Status 1).
App.vue shows a role selector (Proprietar, Medic, Asistent, Recepție, Admin)
and the menu of that role; choosing a menu item changes the current screen,
and App.vue shows that screen's component with v-if. The screens per role
are the ones listed in docs/mockups/README.md.

Components talk through props and emits (docs/decisions.md, 2026-12-14:
Props and emits from Status 1): data goes down as props, a user action goes
up as an emitted event, and the parent changes the state.
Vite (vite.config.js, with the Vue and Tailwind plugins) bundles it all into dist/.

## Data

There is no server, no API and no localStorage yet. Test data lives in
src/data/, with the shape of the «Esquema de datos» sheet, until MySQL
arrives in Status 3 (docs/decisions.md, 2026-12-14: Test data in src/data/
until MySQL). Components import it from there; they do not keep their own
copies.

The app serves one clinic only, so there is no clinics table
(docs/decisions.md, 2026-12-01: One clinic only).

## What does not belong here

How to start the project (docs/dev-environment.md) and why a choice was made
(docs/decisions.md).
