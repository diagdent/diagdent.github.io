# diagdent.github.io — historia zmian

Public changelog for the DiagDent system, published to GitHub Pages.

- **`/`** — Doctor Page: the web platform's doctor entries.
- **`/rss.xml`** — feed of every published release.
- **`/feed/doctor.json`** — JSON feed: web releases (newest-first, max 20).

This repo and its site are public, so they hold `doctor` entries only. Admin
entries (web and consent app) live in the private `namimed-api` repo
(`src/changelog/releases/`); the app shows them to Admin and Manager accounts
behind the login, merged with this feed. The admin entries published here
before 2026-12 remain in this repo's git history.

GitHub Pages serves `Access-Control-Allow-Origin: *`, so the app can fetch the
JSON feed cross-origin without any extra configuration.

## How releases get here

One **Release File** per release under `releases/<product>/<version>.md`:

```markdown
---
product: web
version: 2026.8.1
date: 2026-08-14
entries:
  - text: Polish, user-facing sentence.
    audience: doctor    # the only audience published here
  # Optional per-entry extras (no release uses them yet — sample only):
  # - text: Nowa wyszukiwarka badań.
  #   audience: doctor
  #   media:
  #     type: clip                          # or image
  #     src: /media/2026.8.5/search.webm    # site-absolute, must start with /media/
  #     poster: /media/2026.8.5/search.jpg  # optional still frame (clips)
  #     alt: Nagranie nowej wyszukiwarki    # optional
  #   spotlight:
  #     route: /studies                     # in-app route the feature lives on
  #     anchor: study-search                # element anchor to highlight in-app
---
```

Per-entry optional fields:

- **`media`** — screenshot (`type: image`) or short clip (`type: clip`,
  `.webm`/`.mp4`, rendered as a muted loop that autoplays while ≥50 % visible;
  under `prefers-reduced-motion` it gets manual controls instead). Drop the
  files in `public/media/<version>/` and reference them site-absolute
  (`/media/<version>/…`) — the schema enforces the `/media/` prefix. The JSON
  feed resolves these paths to absolute URLs.
- **`spotlight`** — in-app target (`route` + `anchor`) the app can use to
  highlight the released feature; not rendered on this site.

`admin` and `internal` changes are never committed here — this repo is public; classification
happens during release review (see the `release-changelog` skill in the diagdent
workspace and ADR 0002 in `namimed-api`).

Web releases are written by the Release Skill. consent-app releases are
admin-only, so its `release.py` writes them into `namimed-api`. Pushing to `main` triggers the GitHub Action that builds the Astro
site and deploys Pages — no manual build step.

## Local preview

```sh
npm install
npm run dev
```
