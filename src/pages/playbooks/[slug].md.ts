import type { APIRoute } from 'astro'
import { markdownResponse } from '../../lib/catalog'

const sources = import.meta.glob<string>('../../../playbooks/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
})

export function getStaticPaths() {
  return Object.entries(sources).map(([path, source]) => ({
    params: { slug: path.split('/').at(-1)?.replace(/\.md$/, '') },
    props: { source },
  }))
}

export const GET: APIRoute = ({ props }) => markdownResponse(props.source)
