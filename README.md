# Factory Toolbox

A searchable playbook library for people and a plain Markdown registry for AI agents. The Astro site renders the same Markdown files it serves to agents.

## Run locally

Use Node.js 22.12 or later.

```sh
npm ci
npm run dev
npm run check
npm run build
```

## Find playbooks

Open [registry.md](./registry.md) over HTTPS or from a local copy of the repository. The index links to the full instructions in `playbooks/`. Supporting worksheets live in `resources/`. The repo can be cloned for Git access or downloaded as a ZIP for offline use.

## Edit the library

Add or update a Markdown file in `playbooks/`. Use a filename matching the frontmatter `name`, and include `title`, `description`, `category`, `version`, and `order`. Link resources with a relative path such as `../resources/reference-audit.md`.

Run `npm run registry:sync` after changing catalogue metadata. Commit `registry.md` with the playbook changes so the offline copy matches the website.
