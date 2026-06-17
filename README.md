# Foundations of GitHub Copilot

An interactive, browser-based presentation on the foundations of GitHub Copilot —
focused on day-to-day use in **VS Code** and the **Copilot CLI**. Built with
[Vite](https://vitejs.dev/) and [GSAP](https://gsap.com/).

🔗 **Live deck:** https://miguelmsft.github.io/foundations-of-github-copilot-june-4th-2026/

## Topics covered

Value of agentic development · the Copilot ecosystem · prompting well · models &
the model-vs-harness distinction · customization (instructions, prompt files,
custom agents, skills) · enabling agents (tools, MCP, hooks) · agentic &
multi-agent workflows · an opinionated plan → review → implement → test loop ·
security best practices · billing appendix.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173/
```

Build the static site:

```bash
npm run build    # outputs to dist/
npm run preview  # serve the production build
```

## Controls

| Key | Action |
|-----|--------|
| `←` / `→` | Previous / next slide |
| `A` | Admin panel (hide slides, switch theme) |
| `G` | Slide overview / grid |
| `F` | Fullscreen |

Four themes are available (GitHub Cosmos dark is the default).

## Deployment

Pushing to `main` triggers the [GitHub Actions workflow](.github/workflows/deploy.yml),
which builds the Vite project and publishes `dist/` to GitHub Pages.
