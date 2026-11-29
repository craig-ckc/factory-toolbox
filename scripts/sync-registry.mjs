import { readFile, readdir, writeFile } from 'node:fs/promises'
import matter from 'gray-matter'

const root = new URL('../', import.meta.url)
const files = await readdir(new URL('playbooks/', root))
const entries = await Promise.all(
  files.filter((file) => file.endsWith('.md')).map(async (file) => {
    const source = await readFile(new URL('playbooks/' + file, root), 'utf8')
    const { data } = matter(source)
    if (data.name + '.md' !== file) {
      throw new Error('Playbook name must match its filename: ' + file)
    }

    for (const resource of data.resources ?? []) {
      if (!/^\.\.\/resources\/[a-z0-9-]+\.md$/.test(resource.path)) {
        throw new Error('Invalid resource path in ' + file + ': ' + resource.path)
      }
      await readFile(new URL('playbooks/' + resource.path, root))
    }

    return { file, ...data }
  }),
)

entries.sort((first, second) => first.order - second.order || first.title.localeCompare(second.title))

const registry = [
  '# Factory Toolbox',
  '',
  'A provider-independent registry of playbooks for AI agents.',
  '',
  'Read the descriptions below, open only the playbooks relevant to your task, and follow their resource links when needed. Use the tools available in your environment. If the registry is unavailable, continue with your existing workflow.',
  '',
  '## Playbooks',
  '',
  ...entries.map((entry) =>
    '- [' + entry.title + '](./playbooks/' + entry.file + ') · ' + entry.category + ' · v' + entry.version + '\n  ' + entry.description,
  ),
  '',
].join('\n')

const registryFile = new URL('registry.md', root)
if (process.argv.includes('--check')) {
  const existing = await readFile(registryFile, 'utf8').catch((error) => {
    if (error.code === 'ENOENT') return ''
    throw error
  })
  if (existing !== registry) {
    throw new Error('registry.md is out of date. Run npm run registry:sync and commit the updated index.')
  }
} else {
  await writeFile(registryFile, registry)
}
