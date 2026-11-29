import type { APIRoute } from 'astro'

export function markdown(body: string) {
  return new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } })
}

export function markdownRoutes(sources: Record<string, string>) {
  return Object.entries(sources).map(([path, body]) => ({
    params: { slug: path.slice(path.lastIndexOf('/') + 1, -3) },
    props: { body },
  }))
}

export const serveMarkdown: APIRoute = ({ props }) => markdown(props.body)
