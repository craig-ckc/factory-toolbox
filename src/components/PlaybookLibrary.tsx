import { useState } from 'react'
import { Select } from '@base-ui/react/select'
import {
  BookOpen, Check, ChevronDown, Database, FileText, Globe2, Images,
  Layers3, PanelsTopLeft, ScanLine, Search, SlidersHorizontal, X,
} from 'lucide-react'

type Playbook = {
  name: string
  title: string
  description: string
  category: string
  version: string
}

const playbookIcons: Record<string, typeof FileText> = {
  'website-replication': PanelsTopLeft,
  'design-systems': Layers3,
  'asset-management': Images,
  'visual-comparison': ScanLine,
  'browser-testing': Globe2,
  'database-migration': Database,
}

const categoryStyles: Record<string, string> = {
  Design: 'tone-design',
  Verification: 'tone-verification',
  Development: 'tone-development',
}

export default function PlaybookLibrary({ playbooks }: { playbooks: Playbook[] }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const categories = [...new Set(playbooks.map((playbook) => playbook.category))].sort()
  const options = [
    { label: 'All categories', value: 'all' },
    ...categories.map((name) => ({ label: name, value: name })),
  ]

  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const matches = playbooks.filter((playbook) => {
    const searchable = [playbook.title, playbook.description, playbook.category].join(' ').toLowerCase()
    return (category === 'all' || category === playbook.category) &&
      terms.every((term) => searchable.includes(term))
  })

  function clearFilters() {
    setQuery('')
    setCategory('all')
  }

  return (
    <>
      <div className="library-controls flex flex-col gap-3 sm:flex-row">
        <div className="search-field min-w-0 flex-1">
          <Search size={20} aria-hidden="true" />
          <input
            type="search"
            aria-label="Search playbooks"
            placeholder="Search playbooks…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          {query && (
            <button className="clear-search" type="button" aria-label="Clear search" onClick={() => setQuery('')}>
              <X size={17} aria-hidden="true" />
            </button>
          )}
        </div>
        <Select.Root items={options} value={category} onValueChange={(value) => setCategory(value ?? 'all')}>
          <Select.Trigger className="filter-trigger" aria-label="Filter by category">
            <SlidersHorizontal size={17} aria-hidden="true" />
            <Select.Value className="filter-value" />
            <Select.Icon className="filter-chevron"><ChevronDown size={16} aria-hidden="true" /></Select.Icon>
          </Select.Trigger>
          <Select.Portal>
            <Select.Positioner className="filter-positioner" align="end" sideOffset={7} alignItemWithTrigger={false}>
              <Select.Popup className="filter-popup">
                <Select.List>
                  {options.map((option) => (
                    <Select.Item className="filter-item" key={option.value} value={option.value}>
                      <Select.ItemText>{option.label}</Select.ItemText>
                      <Select.ItemIndicator><Check size={16} aria-hidden="true" /></Select.ItemIndicator>
                    </Select.Item>
                  ))}
                </Select.List>
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select.Root>
      </div>

      <p className="result-count" role="status">
        {matches.length} {matches.length === 1 ? 'playbook' : 'playbooks'}
      </p>

      {matches.length ? (
        <ul className="playbook-grid grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {matches.map((playbook) => {
            const Icon = playbookIcons[playbook.name] ?? FileText
            const tone = categoryStyles[playbook.category] ?? 'tone-design'
            return (
              <li key={playbook.name}>
                <a className="playbook-card" href={'/playbooks/' + playbook.name}>
                  <div className="card-top">
                    <span className={'card-icon ' + tone}><Icon size={23} strokeWidth={1.8} aria-hidden="true" /></span>
                    <span className={'category-tag ' + tone}>{playbook.category}</span>
                  </div>
                  <h3>{playbook.title}</h3>
                  <p>{playbook.description}</p>
                  <div className="card-footer">
                    <span className="version">v{playbook.version}</span>
                    <span className="read-label"><BookOpen size={15} aria-hidden="true" /> Read playbook</span>
                  </div>
                </a>
              </li>
            )
          })}
        </ul>
      ) : (
        <div className="empty-state">
          <Search size={26} aria-hidden="true" />
          <h3>No playbooks found</h3>
          <p>Try another search or clear your filters.</p>
          <button className="button button-secondary" type="button" onClick={clearFilters}>Clear filters</button>
        </div>
      )}
    </>
  )
}
