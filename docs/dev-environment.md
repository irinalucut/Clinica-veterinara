# Development environment

How to start the project. This is the page the agent must find when asked
"how do I start the project?".

Write commands exactly as they are typed. If a command differs on Windows,
give both versions.

## Requirements

- Docker Desktop (the container uses Node 24 with Yarn 4 through corepack)
- Git

Node and Yarn do not need to be installed on the host.

## Start

From the project folder:

```
docker compose up -d
docker compose exec app yarn install
docker compose exec app yarn dev --host
```

`--host` is required: without it Vite listens only inside the container and
the page does not open from the browser.

The app opens at http://localhost:5173.

Other commands, run the same way (`docker compose exec app ...`):

- `yarn build`: production build into dist/
- `yarn preview`: serve the build

## Stop

```
docker compose down
```

## Common problems

TODO: problems that actually happened, each with its fix.
