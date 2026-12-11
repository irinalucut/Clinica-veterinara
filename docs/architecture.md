# Architecture

How the main parts connect. Read this before adding a module or changing how
parts talk to each other. Describe the shape, not every file.

## Parts

- index.html: the single HTML page; loads src/main.js.
- src/main.js: creates the Vue app, loads the global CSS and mounts App.vue on #app.
- src/App.vue: the root component; decides what is shown on the page.
- src/components/: reusable Vue components (today only HelloWorld.vue, from the Vite starter).
- src/style.css: global styles; Tailwind CSS 4 is loaded here.
- src/assets/: images imported by the components (bundled by Vite).
- public/: static files copied as they are (favicon.svg, icons.svg).
- .github/workflows/static.yml: builds the app and deploys it to GitHub Pages.

## How they connect

Everything runs in the browser; there is no server and no API.
index.html → src/main.js → App.vue → components, through Vue component imports.
Vite (vite.config.js, with the Vue and Tailwind plugins) bundles it all into dist/.

## Data

There is no stored data yet: no database, no API, no localStorage.
When the clinic data arrives (pets, owners, appointments), decide where it lives
and record the choice in docs/decisions.md.

## What does not belong here

How to start the project (docs/dev-environment.md) and why a choice was made
(docs/decisions.md).
