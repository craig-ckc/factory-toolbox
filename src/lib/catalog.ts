import { getCollection } from 'astro:content'

export async function getPlaybooks() {
  const entries = await getCollection('playbooks')
  return entries.sort((first, second) =>
    first.data.order - second.data.order || first.data.title.localeCompare(second.data.title),
  )
}

export function markdownResponse(source: string) {
  return new Response(source, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  })
}
