# Clinica veterinara

A web app for a veterinary clinic, built for the course "Tehnologii și aplicații web". Vue 3 + Vite + Tailwind CSS 4.

## Non-standard
- Everything runs in Docker (compose.yaml): run yarn and vite inside the container, not on the host.
- Yarn 4 with node_modules (.yarnrc.yml). Do not use npm.
- Vue 3 with the Composition API only: <script setup>, ref(), JavaScript
  (no TypeScript), Tailwind classes. Never the Options API (export default { data() }).
- No server yet: test data lives in src/data/.

## Structure
src/ Vue app (components/, assets/) · public/ static files · .docker/ container image · docs/ project memory · bin/ checks

## Where to look
- docs/state.md: first, in every session
- docs/hard-rules.md: before you change any file
- docs/dev-environment.md: how to start the project
- docs/testing.md: before you say something works
- docs/architecture.md: before you add a module or change how parts connect
- docs/conventions.md: before you write code or commit
- docs/workflow.md: before you open a pull request or release
- docs/decisions.md: before you reopen a decision
- docs/specs/: the spec, before you build anything
- docs/mockups/: the wireframes; read before building or changing a screen
- docs/explicaciones/: beginner's guide to each code file, in Spanish, with line numbers; after you change a code file, update its guide
- docs/ai-log.md: the human's own AI log; read it, never edit it
- .agents/skills/: procedures, one folder each; read the description at the top of each SKILL.md and follow the one that matches the task
