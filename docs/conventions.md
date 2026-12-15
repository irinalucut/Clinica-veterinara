# Conventions

How code is written and committed here. Read this before writing code or
making a commit.

## Language

Code, comments, commit messages and the files in docs/ are written in English.
Exception: docs/explicaciones/ is in Spanish, because it is for studying the code.

## Code style

No formatter or linter is installed yet; adding one is a dependency, so ask
first (docs/hard-rules.md, rule 3). Until then:

- Follow .editorconfig: UTF-8, LF line endings, 2 spaces, final newline,
  no trailing whitespace.
- Vue components use `<script setup>` (Composition API). The Options API is
  switched off in vite.config.js (`optionsAPI: false`), so it does not work.
- One component per file in src/components/, named in PascalCase
  (`LoginForm.vue`).
- Style with Tailwind classes in the template; write custom CSS only when
  Tailwind cannot do it.
- Text shown to users is Romanian, with diacritics (ă, â, î, ș, ț), and
  follows the mockup of the screen in docs/mockups/.

## Branches

- main always builds: every push to main is deployed to GitHub Pages
  (docs/workflow.md).
- One branch per task, named `feature/<short-name>` or `fix/<short-name>`,
  merged into main through a pull request.

## Commit messages

One line in English, in the imperative, under 72 characters, saying what
the commit does: "Add login form validation", "Fix syntax error in Vite
config". One task per commit; do not mix unrelated changes.
