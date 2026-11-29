import { useMemo, useRef, useState } from 'react'
import { Button } from '@base-ui/react/button'
import { Input } from '@base-ui/react/input'

type Playbook = {
  name: string
  title: string
  description: string
  category: string
  version: string
}

const pageSize = 24
const number = new Intl.NumberFormat('en')

export default function PlaybookDirectory({ playbooks }: { playbooks: Playbook[] }) {
  const searchInput = useRef<HTMLElement>(null)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<string | null>(null)
  const [page, setPage] = useState(1)

  const { index, categories } = useMemo(() => ({
    index: playbooks.map((playbook) => ({
      playbook,
      searchable: [playbook.name, playbook.title, playbook.description, playbook.category].join(' ').toLowerCase(),
    })),
    categories: [...new Set(playbooks.map((playbook) => playbook.category))].sort(),
  }), [playbooks])

  const matches = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
    return index.filter(({ playbook, searchable }) =>
      (category === null || category === playbook.category) &&
      terms.every((term) => searchable.includes(term)),
    )
  }, [index, query, category])

  const offset = (page - 1) * pageSize
  const visible = matches.slice(offset, offset + pageSize)
  const pageCount = Math.ceil(matches.length / pageSize)
  const count = number.format(matches.length)
  const resultLabel = pageCount > 1
    ? number.format(offset + 1) + '–' + number.format(offset + visible.length) + ' of ' + count + ' playbooks'
    : count + (matches.length === 1 ? ' playbook' : ' playbooks')

  function updateQuery(value: string) {
    setQuery(value)
    setPage(1)
  }

  function clearSearch() {
    updateQuery('')
    searchInput.current?.focus()
  }

  return (
    <div className="playbook-directory">
      <div className="directory-search">
        <Input
          ref={searchInput}
          type="search"
          aria-label="Search playbooks"
          placeholder="Search playbooks…"
          value={query}
          onValueChange={updateQuery}
        />
        {query && (
          <Button className="directory-action" aria-label="Clear search" onClick={clearSearch}>Clear</Button>
        )}
      </div>

      {categories.length > 0 && (
        <div className="directory-filters" role="group" aria-label="Filter by category">
          {[null, ...categories].map((value) => (
            <Button
              key={value === null ? 'all-playbooks' : 'category-' + value}
              className="category-filter"
              aria-pressed={category === value}
              onClick={() => {
                setCategory(value)
                setPage(1)
              }}
            >{value ?? 'All playbooks'}</Button>
          ))}
        </div>
      )}

      {visible.length > 0 ? (
        <>
          <div className="directory-columns directory-line" aria-hidden="true">
            <span>Playbook</span><span>Category</span><span>Version</span>
          </div>
          <ul className="directory-list" role="list" aria-label="Playbooks">
            {visible.map(({ playbook }) => {
              const titleId = 'playbook-title-' + playbook.name
              const descriptionId = 'playbook-description-' + playbook.name
              const categoryId = 'playbook-category-' + playbook.name
              const versionId = 'playbook-version-' + playbook.name

              return (
                <li key={playbook.name}>
                  <a
                    className="directory-entry directory-line"
                    href={'/playbooks/' + playbook.name}
                    aria-labelledby={titleId}
                    aria-describedby={[descriptionId, categoryId, versionId].join(' ')}
                  >
                    <div className="entry-title">
                      <h3 id={titleId}>{playbook.title}</h3>
                      <p id={descriptionId}>{playbook.description}</p>
                    </div>
                    <span className="entry-category" id={categoryId}><span className="sr-only">Category: </span>{playbook.category}</span>
                    <span className="entry-version" id={versionId}><span className="sr-only">Version: </span>{playbook.version}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </>
      ) : (
        <div className="directory-empty">
          <p>No playbooks found.</p>
          {(query || category !== null) && (
            <Button className="directory-action" onClick={() => {
              setCategory(null)
              clearSearch()
            }}>Clear filters</Button>
          )}
        </div>
      )}

      <p className="sr-only" role="status">{resultLabel}</p>
      {pageCount > 1 && (
        <nav className="directory-pagination" aria-label="Registry pages">
          <span aria-hidden="true">{resultLabel}</span>
          <div>
            <Button className="directory-action" disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</Button>
            <Button className="directory-action" disabled={page === pageCount} onClick={() => setPage(page + 1)}>Next</Button>
          </div>
        </nav>
      )}
    </div>
  )
}
