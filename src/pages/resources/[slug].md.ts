import { markdownRoutes, serveMarkdown } from '../../lib/raw-markdown'

const sources = import.meta.glob<string>('../../../resources/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
})

export const getStaticPaths = () => markdownRoutes(sources)
export const GET = serveMarkdown
