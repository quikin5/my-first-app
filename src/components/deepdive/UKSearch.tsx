import { useState } from 'react'
import type { UniqueKey } from '../../types'
import { countryFlag } from '../../utils/formatters'

interface UKSearchProps {
  uks: UniqueKey[]
  selectedId: string | null
  onSelect: (ukId: string) => void
}

export default function UKSearch({ uks, selectedId, onSelect }: UKSearchProps) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)

  const filtered = query.length === 0 ? uks : uks.filter(uk =>
    uk.id.toLowerCase().includes(query.toLowerCase()) ||
    uk.companyToExecute.toLowerCase().includes(query.toLowerCase()) ||
    uk.companyToBill.toLowerCase().includes(query.toLowerCase())
  )

  const selected = uks.find(uk => uk.id === selectedId)

  return (
    <div style={{ position: 'relative', width: 320 }}>
      <input
        type="text"
        style={{
          width: '100%', boxSizing: 'border-box',
          border: '2px solid #E0E0E8', borderRadius: 10,
          padding: '9px 14px', fontSize: 13, fontWeight: 500,
          fontFamily: 'Poppins, system-ui, sans-serif',
          outline: 'none', color: '#1A1A1A',
          transition: 'border-color 0.15s',
        }}
        onFocus={e => { e.currentTarget.style.borderColor = '#FF441F'; setQuery(''); setOpen(true) }}
        onBlur={e => { e.currentTarget.style.borderColor = '#E0E0E8'; setTimeout(() => setOpen(false), 150) }}
        placeholder="Search UK by ID or maker…"
        value={query || (selected && !open ? `${selected.id} · ${selected.companyToExecute}` : query)}
        onChange={e => { setQuery(e.target.value); setOpen(true) }}
      />
      {open && filtered.length > 0 && (
        <ul style={{
          position: 'absolute', zIndex: 50, top: '100%', marginTop: 4,
          width: '100%', background: '#fff', border: '1.5px solid #E0E0E8',
          borderRadius: 10, boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
          maxHeight: 260, overflowY: 'auto', listStyle: 'none', padding: 6, margin: 0,
          fontFamily: 'Poppins, system-ui, sans-serif',
        }}>
          {filtered.map(uk => (
            <li
              key={uk.id}
              onMouseDown={() => { onSelect(uk.id); setQuery(''); setOpen(false) }}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '8px 10px', borderRadius: 7, cursor: 'pointer',
                background: uk.id === selectedId ? '#FFF2EF' : 'transparent',
                transition: 'background 0.1s',
              }}
              onMouseEnter={e => { if (uk.id !== selectedId) (e.currentTarget as HTMLElement).style.background = '#F8F8FA' }}
              onMouseLeave={e => { if (uk.id !== selectedId) (e.currentTarget as HTMLElement).style.background = 'transparent' }}
            >
              <div>
                <span style={{ fontFamily: 'monospace', fontSize: 12, fontWeight: 700, color: '#FF441F' }}>{uk.id}</span>
                <span style={{ fontSize: 13, color: '#1A1A1A', marginLeft: 8 }}>{uk.companyToExecute}</span>
              </div>
              <span style={{ fontSize: 12, color: '#8A8A9A' }}>{countryFlag[uk.country]} {uk.country}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
