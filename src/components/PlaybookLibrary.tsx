import { useMemo, useRef, useState } from 'react'
import { Select } from '@base-ui/react/select'

type Playbook = {
  name: string
  title: string
  description: string
  category: string
  version: string
}

const pageSize = 24
const number = new Intl.NumberFormat('en')

export default function PlaybookLibrary({ playbooks }: { playbooks: Playbook[] }) {
  const searchInput = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<string | null>(null)
  const [page, setPage] = useState(1)

  const { items, options } = useMemo(() => {
    const categories = [...new Set(playbooks.map((playbook) => playbook.category))].sort()
    return {
      items: playbooks.map((playbook) => ({
        playbook,
        searchable: [playbook.name, playbook.title, playbook.description, playbook.category].join(' ').toLowerCase(),
      })),
      options: [
        { label: 'All categories', value: null },
        ...categories.map((name) => ({ label: name, value: name })),
      ],
    }
  }, [playbooks])

  const matches = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
    return items.filter(({ playbook, searchable }) =>
      (category === null || category === playbook.category) &&
      terms.every((term) => searchable.includes(term)),
    )
  }, [items, query, category])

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
    <div className="registry-directory">
      <div className="registry-controls flex flex-col gap-2.5 sm:flex-row">
        <div className="search-field min-w-0 flex-1">
          <input
            ref={searchInput}
            type="search"
            aria-label="Search playbooks"
            placeholder="Search playbooks…"
            value={query}
            onChange={(event) => updateQuery(event.target.value)}
          />
          {query && (
            <button type="button" className="clear-search" aria-label="Clear search" onClick={clearSearch}>Clear</button>
          )}
        </div>
        <Select.Root
          items={options}
          value={category}
          onValueChange={(value) => {
            setCategory(value)
            setPage(1)
          }}
        >
          <Select.Trigger className="filter-trigger select-chevron" aria-label="Filter by category">
            <Select.Value placeholder="All categories" />
          </Select.Trigger>
          <Select.Portal>
            <Select.Positioner className="filter-positioner" align="end" sideOffset={5} alignItemWithTrigger={false}>
              <Select.Popup className="filter-popup">
                <Select.List>
                  {options.map((option) => (
                    <Select.Item className="filter-item" key={option.label} value={option.value}>
                      <Select.ItemText>{option.label}</Select.ItemText>
                    </Select.Item>
                  ))}
                </Select.List>
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select.Root>
      </div>

      {visible.length > 0 ? (
        <>
          <div className="registry-columns entry-grid" aria-hidden="true">
            <span>Playbook</span>
            <div className="entry-meta"><span>Category</span><span>Version</span></div>
          </div>
          <ul className="registry-rows" role="list" aria-label="Playbooks">
            {visible.map(({ playbook }) => {
              const titleId = 'playbook-title-' + playbook.name
              const descriptionId = 'playbook-description-' + playbook.name
              const metadataId = 'playbook-metadata-' + playbook.name

              return (
                <li key={playbook.name}>
                  <a
                    className="registry-row entry-grid"
                    href={'/playbooks/' + playbook.name}
                    aria-labelledby={titleId}
                    aria-describedby={descriptionId + ' ' + metadataId}
                  >
                    <div className="min-w-0">
                      <h3 id={titleId}>{playbook.title}</h3>
                      <p id={descriptionId}>{playbook.description}</p>
                    </div>
                    <div className="entry-meta" id={metadataId}>
                      <span><span className="sr-only">Category: </span>{playbook.category}</span>
                      <span className="version"><span className="sr-only">Version: </span>{playbook.version}</span>
                    </div>
                  </a>
                </li>
              )
            })}
          </ul>
        </>
      ) : (
        <div className="empty-state">
          <p>No playbooks found.</p>
          {(query || category !== null) && (
            <button
              className="button"
              type="button"
              onClick={() => {
                setCategory(null)
                clearSearch()
              }}
            >Clear filters</button>
          )}
        </div>
      )}

      <div className="registry-footer">
        <p className="registry-count" role="status">{resultLabel}</p>
        {pageCount > 1 && (
          <nav className="pagination flex gap-2" aria-label="Registry pages">
            <button className="button" type="button" disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button>
            <button className="button" type="button" disabled={page === pageCount} onClick={() => setPage(page + 1)}>Next</button>
          </nav>
        )}
      </div>
    </div>
  )
}
