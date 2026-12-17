# CentCanvas

**The Aicentos canvas studio** — canvas composition, AI image/video/audio generation, reference-image editing, a chat assistant, a prompt library, and asset management in one interface, built for exploring visual ideas and iterating on them.

[中文](README.md) · [Aicentos](https://aicentos.com) · [Upstream project](https://github.com/basketikun/infinite-canvas)

> CentCanvas is a fork of the open-source [basketikun/infinite-canvas](https://github.com/basketikun/infinite-canvas) (MIT License). The original author's attribution and the copyright notice in [LICENSE](LICENSE) are preserved; Aicentos model channels and branding are layered on top. The project is under active development and does not guarantee compatibility with historical local data.

## Features

- **Free-form canvas**: multiple canvas projects, node drag/resize, connections, minimap, undo/redo, import/export.
- **AI creation**: text-to-image, image-to-image, reference-image editing, text chat, and audio/video generation, using model channels you configure yourself.
- **Canvas assistant**: chat and generate around selected and upstream nodes, and insert results back into the canvas.
- **Plugin system**: built-in plugin marketplace to install, update, and manage plugins, plus plugin package uploads; start from [plugins/template](plugins/template/).
- **Custom API calls**: customize how image/video APIs are invoked to fit relays and self-hosted services.
- **Prompt library**: several built-in open-source prompt sources plus custom standard-JSON sources, fetched directly by the browser and cached locally.
- **Three runtimes**: pure Web (static site, data stays in the browser), local CLI (data and credentials on your machine, MCP support so agents like Codex and Claude Code can drive the canvas), and desktop (Electron shell over the local CLI; build it yourself).

## Connecting Aicentos (dual protocol)

Under Settings → Channels, add a channel with an API key created at [aicentos.com](https://aicentos.com), and set the Base URL for the protocol you use — **the two protocols use different URLs; do not mix them up**:

| Protocol | Base URL | Notes |
| --- | --- | --- |
| Claude (Anthropic format) | `https://aicentos.com` | **No `/v1` suffix** |
| OpenAI format | `https://aicentos.com/v1` | With `/v1` |

In the pure Web build, your API key stays in the browser and requests go directly from the browser to the model service; never enter your key into a deployment you do not trust. Other OpenAI-/Claude-compatible channels work the same way.

## Quick start

Requires Node.js 24 (recommended) and pnpm (the version is pinned via `packageManager`; run `corepack enable`):

```bash
git clone https://github.com/aicentos/centcanvas.git
cd centcanvas
git checkout centfox
pnpm install --frozen-lockfile

pnpm dev:web   # pure Web build, http://localhost:3000
pnpm dev       # local CLI build (full features, MCP support)
```

## Deployment

### Cloudflare Pages (recommended, pure Web build)

The repo ships [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml): pushes to the `centfox` branch (touching `apps/web/**`, `packages/**`, etc.) or a manual `workflow_dispatch` build `apps/web/dist` and publish it with `wrangler pages deploy`. Before the first run, configure these under Settings → Secrets and variables → Actions:

| Kind | Name | Purpose |
| --- | --- | --- |
| Secret | `CLOUDFLARE_API_TOKEN` | API token with Cloudflare Pages edit permission |
| Secret | `CLOUDFLARE_ACCOUNT_ID` | Cloudflare account ID |
| Variable (optional) | `CLOUDFLARE_PAGES_PROJECT` | Pages project name, defaults to `centcanvas` |

To deploy manually from your machine:

```bash
pnpm install --frozen-lockfile
pnpm build:web
npx wrangler pages deploy apps/web/dist --project-name=centcanvas
```

### Docker (pure Web build)

```bash
docker build -t centcanvas .
docker run -d --name centcanvas -p 3000:3000 centcanvas
# open http://localhost:3000
```

### Other static hosting

`pnpm build:web` outputs a fully static site to `apps/web/dist` that can be hosted anywhere; configure a fallback of unknown paths to `index.html` for SPA routing.

> The local CLI build is for personal use on your own machine only: it has no login protection, so never deploy it to a server or expose it to others — anyone who can reach it could view your work, use your model keys, and run code on that machine. For multi-user access, deploy the pure Web build.

## Development

```bash
pnpm install --frozen-lockfile
pnpm dev:web        # Web build dev server (Vite HMR)
pnpm dev            # local CLI dev
pnpm dev:desktop    # desktop dev
pnpm build:web      # build the Web app into apps/web/dist
pnpm build:desktop  # package the desktop app into apps/desktop/dist/
pnpm test           # run package tests
```

- Stack: Vite, React, React Router, TypeScript, Tailwind CSS, Zustand; pnpm workspace (`apps/*`, `packages/*`, `plugins/*`).
- The `centfox` branch is where CentCanvas is developed; CI ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)) runs `pnpm install` + `pnpm build:web` on pushes and pull requests targeting `centfox`.
- Detailed feature and development docs live in [apps/docs](apps/docs/content/docs/) (Chinese); see the [canvas node manual](apps/docs/content/docs/canvas/canvas-node-manual.mdx) and [shortcuts](apps/docs/content/docs/canvas/canvas-shortcuts.mdx).

## License and attribution

[MIT License](LICENSE). CentCanvas is derived from [basketikun/infinite-canvas](https://github.com/basketikun/infinite-canvas); the original copyright belongs to basketikun, and the copyright and permission notice in `LICENSE` are retained. Please keep the original author's attribution in derivative works and redistributions.
