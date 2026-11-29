import { Button } from '@base-ui/react/button'
import { Input } from '@base-ui/react/input'
import { useEffect, useMemo, useRef, useState } from 'react'

interface Entry {
  name: string
  title: string
  description: string
  category: string
}

const pageSize = 24
const number = new Intl.NumberFormat('en')

export default function PlaybookIndex({ entries }: { entries: Entry[] }) {
  const input = useRef<HTMLElement>(null)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<string | null>(null)
  const [page, setPage] = useState(1)

  const indexed = useMemo(() => entries.map((entry) => ({
    entry,
    search: [entry.name, entry.title, entry.description, entry.category].join(' ').toLowerCase(),
  })), [entries])
  const categories = useMemo(() => [...new Set(entries.map((entry) => entry.category))].sort(), [entries])

  useEffect(() => {
    function focusSearch(event: KeyboardEvent) {
      if (event.defaultPrevented || event.isComposing || !event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      if (event.code !== 'Slash') return
      const target = event.target
      if (target instanceof HTMLElement && target.closest('input, textarea, select, [contenteditable]')) return
      event.preventDefault()
      input.current?.focus()
    }
    window.addEventListener('keydown', focusSearch)
    return () => window.removeEventListener('keydown', focusSearch)
  }, [])

  const results = useMemo(() => {
    const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
    return indexed.filter(({ entry, search }) =>
      (category === null || entry.category === category) && words.every((word) => search.includes(word)),
    )
  }, [indexed, query, category])
  const offset = (page - 1) * pageSize
  const visible = results.slice(offset, offset + pageSize)
  const pages = Math.ceil(results.length / pageSize)
  const resultCount = number.format(results.length)
  const resultText = pages > 1
    ? number.format(offset + 1) + '–' + number.format(offset + visible.length) + ' of ' + resultCount + ' playbooks'
    : resultCount + (results.length === 1 ? ' playbook' : ' playbooks')

  function search(value: string) {
    setQuery(value)
    setPage(1)
  }

  function clear() {
    search('')
    input.current?.focus()
  }

  return (
    <>
      <div className="search-line">
        <Input
          ref={input}
          type="search"
          value={query}
          placeholder="Search playbooks…"
          aria-label="Search playbooks"
          aria-keyshortcuts="Alt+/"
          onValueChange={search}
          onKeyDown={(event) => {
            if (event.key === 'Escape' && query) clear()
          }}
        />
        {query
          ? <Button className="quiet-button" aria-label="Clear search" onClick={clear}>Clear</Button>
          : <kbd className="search-key" aria-hidden="true">Alt /</kbd>}
      </div>

      {categories.length > 0 && (
        <div className="filter-line" role="group" aria-label="Filter by category">
          {[null, ...categories].map((value) => (
            <Button
              key={value === null ? 'all' : 'category-' + value}
              className="filter-button"
              aria-label={value === null ? 'All playbooks' : undefined}
              aria-pressed={category === value}
              onClick={() => {
                setCategory(value)
                setPage(1)
              }}
            >{value ?? 'All'}</Button>
          ))}
        </div>
      )}

      {visible.length > 0 ? (
        <>
          <div className="index-columns index-grid" aria-hidden="true">
            <span>Playbook</span><span>Category</span>
          </div>
          <ul className="index-list" aria-label="Playbooks" role="list">
            {visible.map(({ entry }) => {
              const title = 'title-' + entry.name
              const summary = 'description-' + entry.name
              const categoryId = 'category-' + entry.name
              return (
                <li key={entry.name}>
                  <a
                    className="index-row index-grid"
                    href={'/playbooks/' + entry.name}
                    aria-labelledby={title}
                    aria-describedby={summary + ' ' + categoryId}
                  >
                    <div className="index-name">
                      <h3 id={title}>{entry.title}</h3>
                      <p id={summary}>{entry.description}</p>
                    </div>
                    <span className="index-category" id={categoryId}>
                      <span className="sr-only">Category: </span>{entry.category}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </>
      ) : (
        <div className="index-empty">
          <p>No playbooks found.</p>
          {(query || category !== null) && (
            <Button className="quiet-button" onClick={() => {
              setCategory(null)
              clear()
            }}>Clear filters</Button>
          )}
        </div>
      )}

      <p className="sr-only" role="status">{resultText}</p>
      {pages > 1 && (
        <nav className="index-pagination" aria-label="Playbook pages">
          <span>{resultText}</span>
          <div className="flex gap-2">
            <Button className="quiet-button" disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</Button>
            <Button className="quiet-button" disabled={page === pages} onClick={() => setPage(page + 1)}>Next</Button>
          </div>
        </nav>
      )}
    </>
  )
}
