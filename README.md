# My galaxy

A learning journal and homelab showcase, built with [Astro](https://astro.build).
Everything you write is plain Markdown in `src/content/`. Astro turns it into the site.

## Run it on your machine

You need **Node.js 22.23 or newer** (check with `node -v`).

```bash
npm install      # once: downloads Astro into node_modules/
npm run dev      # starts the site at http://localhost:4321
```

Leave `npm run dev` running. Every time you save a Markdown file, the page in your
browser updates by itself.

To see the final version exactly as it will be published:

```bash
npm run build    # creates the finished site in dist/
npm run preview  # serves dist/ at http://localhost:4321
```

## How the galaxy is organised

The map is fixed: **you** (the astronaut) in the middle, your **homelab** as the
orbiting station, and four planets. You never edit the map to add content.
Everything you write flows into a planet based on its frontmatter:

| Planet | What lands there |
| --- | --- |
| Learning Orbit | every file in `topics/`, as a card with its note count (`status: planned` = dashed card) |
| Missions | every file in `missions/`, grouped by `status: active`, `planned` or `retired` |
| Exploration Zone | notes with `type: research` or `type: design`, and notes without a `topic` |
| Discoveries | logs with `kind: win` or `kind: blackbox`, and notes with `type: decision` |

The Captain's Log (`logs/`) is the timeline that runs through all of it.

## Where things live

```
src/
├── content/              ← YOU WRITE HERE (Markdown only)
│   ├── topics/           ← Learning Orbit cards
│   ├── missions/         ← goals with phases and checkbox tasks
│   ├── logs/             ← captain's log, one file per working day
│   └── notes/            ← all notes
├── content.config.ts     ← which frontmatter fields each kind of file has
├── config.ts             ← your name, repo link, telemetry URL
├── pages/                ← one file per page; the file name is the URL
├── components/           ← galaxy map, astronaut, cards, telemetry
├── layouts/Base.astro    ← header menu, footer, starfield
├── lib/                  ← helpers that decide what goes where
└── styles/global.css     ← colours and fonts for the whole site
```

## Adding things

**A topic** (a new card in the Learning Orbit). Create `src/content/topics/terraform.md`:

```markdown
---
title: Terraform
focus: State, modules, providers
status: forming   # mapped | forming | planned (planned = dashed "not explored yet")
order: 8          # optional: position in the grid
---
A short intro to the topic.
```

**A note.** Create `src/content/notes/my-note.md`:

```markdown
---
title: What I learned about X
topic: kubernetes          # optional: which Learning Orbit card it belongs to
mission: homelab-v2        # optional: shows the note on that mission's page
type: note                 # note | research | design (→ Exploration) | decision (→ Discoveries)
status: nebula             # nebula (raw) | protostar (in progress) | star (done)
---
Your text here.
```

`topic` and `mission` must match a file name in `topics/` or `missions/`
(without `.md`). If you make a typo, the build stops and tells you, so you
never publish a broken link.

**A log entry.** Create `src/content/logs/2026-12-01-short-title.md`:

```markdown
---
title: Bootstrapped k3s
date: 2026-12-01
mission: homelab-v2
kind: log                  # log | blackbox (something broke) | win (it finally worked)
summary: One line shown in lists.
---
What I did today, what broke, how I fixed it.
```

"Day N" is counted automatically from your first log.

**A mission.** Every `## Heading` is a phase, every `- [ ]` is a task.
Tick a box (`- [x]`), and the trajectory, progress bar and "current phase"
update on the next build. Status is `active`, `planned` or `retired`; the
active one appears on the home page.

## Publishing on GitHub Pages

1. Push this folder to a GitHub repository.
2. In the repo: **Settings → Pages → Source: GitHub Actions**.
3. Every push to `main` now runs `.github/workflows/deploy.yml`, which runs the
   same `npm run build` as you do locally and publishes `dist/`.

Set your name and repo link in `src/config.ts` first.

## Later: serving it from your own cluster

The `Dockerfile` builds the site and puts it in an nginx container:

```bash
docker build -t my-galaxy .
docker run -p 8080:80 my-galaxy
```

From there it's a normal image you can deploy to your cluster with Flux.

## Live station telemetry

When your homelab can publish a small JSON file (through something like a
Cloudflare Tunnel, without opening ports at home) shaped like

```json
{ "nodes": 3, "pods": 42, "uptime": "12d 4h" }
```

put its URL in `TELEMETRY_URL` in `src/config.ts`. The telemetry card fetches
it in the visitor's browser. Only publish harmless numbers: no hostnames or IPs.
The server returning the JSON has to allow your site's origin (a CORS header).
