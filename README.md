# Factory Toolbox

A searchable directory of playbooks for AI agents. The site and Markdown registry use the same authored playbooks.

## Develop

Use Node.js 22.12 or later.

```sh
npm ci
npm run dev
npm run check
npm run build
```

## Publish a playbook

Add a kebab-case Markdown file to `playbooks/` with its name, title, description, category, version, and order in frontmatter. Put supporting files in `resources/` and link to them with paths such as `../resources/reference-audit.md`.

Run `npm run registry:sync` after editing catalogue metadata. Commit the generated [Markdown registry](registry.md) along with its source playbooks.
