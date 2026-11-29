import { readFile, readdir, writeFile } from 'node:fs/promises'
import matter from 'gray-matter'

const source = new URL('../playbooks/', import.meta.url)
const registry = new URL('../registry.md', import.meta.url)
const names = (await readdir(source)).filter((name) => name.endsWith('.md'))
const entries = await Promise.all(names.map(async (name) => {
  const { data } = matter(await readFile(new URL(name, source), 'utf8'))
  if (name !== data.name + '.md') throw new Error('Playbook filename does not match its name: ' + name)
  for (const { path } of data.resources ?? []) {
    if (!/^\.\.\/resources\/[a-z0-9-]+\.md$/.test(path)) throw new Error('Invalid resource path: ' + path)
    await readFile(new URL(path, source))
  }
  return data
}))
entries.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title))

const preamble = [
  '# Factory Toolbox',
  '',
  'A provider-independent registry of playbooks for AI agents.',
  '',
  'Read the descriptions below, open only the playbooks relevant to your task, and follow their resource links when needed. Use the tools available in your environment. If the registry is unavailable, continue with your existing workflow.',
  '',
  '## Playbooks',
  '',
]
const rows = entries.flatMap(({ title, name, category, version, description }) =>
  ['- [' + title + '](./playbooks/' + name + '.md) · ' + category + ' · v' + version, '  ' + description],
)
const markdown = [...preamble, ...rows, ''].join('\n')

if (process.argv.includes('--check')) {
  if (await readFile(registry, 'utf8') !== markdown) {
    throw new Error('registry.md is stale. Run npm run registry:sync and commit the result.')
  }
} else {
  await writeFile(registry, markdown)
}
