import { useState, useRef, useEffect } from 'react'

interface Option {
  value: string
  label: string
  prefix?: string   // e.g. flag emoji
}

interface MultiSelectDropdownProps {
  label: string
  options: Option[]
  selected: string[]
  onChange: (values: string[]) => void
  searchPlaceholder?: string
}

const F = 'Poppins, system-ui, sans-serif'

export default function MultiSelectDropdown({
  label, options, selected, onChange, searchPlaceholder = 'Search…'
}: MultiSelectDropdownProps) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const ref = useRef<HTMLDivElement>(null)

  // Close on outside click
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const filtered = options.filter(o =>
    o.label.toLowerCase().includes(query.toLowerCase()) ||
    o.value.toLowerCase().includes(query.toLowerCase())
  )

  function toggle(value: string) {
    if (selected.includes(value)) onChange(selected.filter(v => v !== value))
    else onChange([...selected, value])
  }

  function toggleAll() {
    if (selected.length === options.length) onChange([])
    else onChange(options.map(o => o.value))
  }

  // Button label
  let buttonText: string
  if (selected.length === 0) buttonText = `All ${label}s`
  else if (selected.length === 1) {
    const opt = options.find(o => o.value === selected[0])
    buttonText = opt ? `${opt.prefix ? opt.prefix + ' ' : ''}${opt.label}` : selected[0]
  } else {
    buttonText = `${selected.length} ${label}s selected`
  }

  return (
    <div ref={ref} style={{ position: 'relative', display: 'inline-block', fontFamily: F }}>
      {/* Trigger button */}
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          padding: '8px 14px', borderRadius: 10, cursor: 'pointer',
          border: open || selected.length > 0 ? '2px solid #FF441F' : '2px solid #E0E0E8',
          background: selected.length > 0 ? '#FFF2EF' : '#fff',
          color: selected.length > 0 ? '#FF441F' : '#555',
          fontSize: 13, fontWeight: 600, fontFamily: F,
          transition: 'all 0.15s', whiteSpace: 'nowrap',
          minWidth: 160,
        }}
      >
        <span style={{ fontSize: 11, fontWeight: 700, color: selected.length > 0 ? '#FF441F' : '#AAAAB8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          {label}
        </span>
        <span style={{ flex: 1, textAlign: 'left' }}>{buttonText}</span>
        {selected.length > 0 && (
          <span
            style={{ background: '#FF441F', color: '#fff', borderRadius: 999, fontSize: 10, fontWeight: 800, padding: '1px 6px', lineHeight: '16px' }}
          >
            {selected.length}
          </span>
        )}
        {/* Chevron */}
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.15s', flexShrink: 0 }}>
          <path d="M2 4l4 4 4-4" stroke={selected.length > 0 ? '#FF441F' : '#AAAAB8'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* Dropdown panel */}
      {open && (
        <div style={{
          position: 'absolute', top: 'calc(100% + 6px)', left: 0, zIndex: 100,
          background: '#fff', borderRadius: 12, minWidth: 220,
          boxShadow: '0 8px 32px rgba(0,0,0,0.14)',
          border: '1.5px solid #F0F0F2',
          overflow: 'hidden',
        }}>
          {/* Search box */}
          <div style={{ padding: '10px 10px 6px', borderBottom: '1px solid #F0F0F2' }}>
            <div style={{ position: 'relative' }}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ position: 'absolute', left: 9, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}>
                <circle cx="6" cy="6" r="4.5" stroke="#AAAAB8" strokeWidth="1.5" />
                <path d="M10 10l2 2" stroke="#AAAAB8" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <input
                autoFocus
                type="text"
                placeholder={searchPlaceholder}
                value={query}
                onChange={e => setQuery(e.target.value)}
                style={{
                  width: '100%', boxSizing: 'border-box',
                  padding: '7px 10px 7px 28px', border: '1.5px solid #E0E0E8',
                  borderRadius: 8, fontSize: 12, fontFamily: F, outline: 'none',
                  color: '#1A1A1A',
                }}
                onFocus={e => e.currentTarget.style.borderColor = '#FF441F'}
                onBlur={e => e.currentTarget.style.borderColor = '#E0E0E8'}
              />
            </div>
          </div>

          {/* Select all row */}
          <div
            onClick={toggleAll}
            style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '8px 12px', cursor: 'pointer',
              borderBottom: '1px solid #F0F0F2',
              background: '#FAFAFA',
            }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = '#FFF2EF'}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = '#FAFAFA'}
          >
            <div style={{
              width: 16, height: 16, borderRadius: 4, flexShrink: 0,
              border: '2px solid',
              borderColor: selected.length === options.length ? '#FF441F' : '#D0D0D8',
              background: selected.length === options.length ? '#FF441F' : '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {selected.length === options.length && (
                <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
                  <path d="M1 3.5l2.5 2.5L8 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
              {selected.length > 0 && selected.length < options.length && (
                <div style={{ width: 8, height: 2, background: '#FF441F', borderRadius: 1 }} />
              )}
            </div>
            <span style={{ fontSize: 12, fontWeight: 600, color: '#555', fontFamily: F }}>Select all</span>
          </div>

          {/* Options list */}
          <div style={{ maxHeight: 220, overflowY: 'auto' }}>
            {filtered.length === 0 ? (
              <p style={{ fontSize: 12, color: '#AAAAB8', padding: '12px 14px', margin: 0, fontFamily: F }}>No matches</p>
            ) : (
              filtered.map(opt => {
                const checked = selected.includes(opt.value)
                return (
                  <div
                    key={opt.value}
                    onClick={() => toggle(opt.value)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 10,
                      padding: '8px 12px', cursor: 'pointer',
                      background: checked ? '#FFF2EF' : 'transparent',
                      transition: 'background 0.1s',
                    }}
                    onMouseEnter={e => { if (!checked) (e.currentTarget as HTMLElement).style.background = '#F8F8FA' }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = checked ? '#FFF2EF' : 'transparent' }}
                  >
                    {/* Checkbox */}
                    <div style={{
                      width: 16, height: 16, borderRadius: 4, flexShrink: 0,
                      border: `2px solid ${checked ? '#FF441F' : '#D0D0D8'}`,
                      background: checked ? '#FF441F' : '#fff',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      transition: 'all 0.12s',
                    }}>
                      {checked && (
                        <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
                          <path d="M1 3.5l2.5 2.5L8 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </div>
                    {opt.prefix && <span style={{ fontSize: 15 }}>{opt.prefix}</span>}
                    <span style={{ fontSize: 13, fontWeight: checked ? 600 : 400, color: checked ? '#FF441F' : '#1A1A1A', fontFamily: F }}>
                      {opt.label}
                    </span>
                  </div>
                )
              })
            )}
          </div>

          {/* Footer — clear */}
          {selected.length > 0 && (
            <div style={{ padding: '8px 12px', borderTop: '1px solid #F0F0F2', display: 'flex', justifyContent: 'flex-end' }}>
              <button
                onClick={() => { onChange([]); setOpen(false) }}
                style={{ fontSize: 12, fontWeight: 600, color: '#FF441F', background: 'none', border: 'none', cursor: 'pointer', fontFamily: F }}
              >
                Clear selection
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
