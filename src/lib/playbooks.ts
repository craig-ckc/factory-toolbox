import { getCollection } from 'astro:content'

export async function listPlaybooks() {
  const playbooks = await getCollection('playbooks')
  return playbooks.sort(({ data: a }, { data: b }) => a.order - b.order || a.title.localeCompare(b.title))
}
