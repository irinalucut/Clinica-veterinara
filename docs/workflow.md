# Workflow

How a change gets from an idea to the main branch. Read this before opening a
pull request or making a release.

## For each task

1. Write or update the spec in docs/specs/, starting from docs/specs/TEMPLATE.md.
2. Ask the agent for a plan first, then for the code.
3. Read the diff, run the project, run bin/check.
4. Write what happened in docs/ai-log.md.
5. Commit, push, open a pull request.

## Releases

Every push to main deploys the app to GitHub Pages:
https://irinalucut.github.io/Clinica-veterinara/

The workflow .github/workflows/static.yml installs the dependencies, runs
`yarn build` and publishes dist/. It takes one or two minutes; follow it in
the Actions tab on GitHub. If it fails, the old version stays online.

dist/ is not committed: it is built by the workflow.
The Vite base path is /Clinica-veterinara/ (vite.config.js); if the repository
is renamed, change it there too.
