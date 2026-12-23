# Relay Studio

Relay is a fictional studio workspace that brings together Projects, Clients, Finance, Hiring, and Sales. Work items share the same ownership and resolution state across Home, the client brief, and area views. Use the role selector to try the Editor experience with Projects and Clients only. This is a frontend demo, not an authentication boundary; changes reset on reload.

Each screen has its own link (for example `#finance`). Add `?role=editor` before the `#` to open the two-area editor view.

## Run and verify

Use Node 22 and pnpm 10.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm exec tsc --noEmit && pnpm build
```

## Deploy on Netlify

Import the GitHub repository in Netlify and deploy its default branch. The included `netlify.toml` builds the app and publishes `dist`. The app does not need environment secrets or a backend.
