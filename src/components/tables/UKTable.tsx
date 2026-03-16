import type { UniqueKey, UKMetrics } from '../../types'
import { formatUSD, toUSD, ukStatusLabel, countryFlag } from '../../utils/formatters'

const statusStyle: Record<string, React.CSSProperties> = {
  approved:         { background: '#E8F8ED', color: '#1A7A35' },
  closed:           { background: '#E8F0FF', color: '#1D4ED8' },
  pending_approval: { background: '#FFF8E1', color: '#7A6800' },
  draft:            { background: '#F4F4F6', color: '#6B6B6B' },
  rejected:         { background: '#FFE8E8', color: '#CC0000' },
}

const th: React.CSSProperties = {
  padding: '12px 14px',
  textAlign: 'left',
  fontSize: 11,
  fontWeight: 700,
  color: '#fff',
  textTransform: 'uppercase',
  letterSpacing: '0.06em',
  whiteSpace: 'nowrap',
}

const thRight: React.CSSProperties = { ...th, textAlign: 'right' }

interface UKTableProps {
  uks: UniqueKey[]
  ukMetrics: UKMetrics[]
  onSelectUK: (ukId: string) => void
}

export default function UKTable({ uks, ukMetrics, onSelectUK }: UKTableProps) {
  const metricsMap = Object.fromEntries(ukMetrics.map(m => [m.ukId, m]))

  if (uks.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '48px 0', color: '#AAAAB8', fontFamily: 'Poppins, system-ui, sans-serif', fontSize: 13 }}>
        No UKs match the current filters
      </div>
    )
  }

  return (
    <div style={{ borderRadius: 16, overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', fontFamily: 'Poppins, system-ui, sans-serif' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
        <thead>
          <tr style={{ background: '#FF441F' }}>
            <th style={th}>UK ID</th>
            <th style={th}>Maker</th>
            <th style={th}>Biller</th>
            <th style={th}>Country</th>
            <th style={thRight}>Budget</th>
            <th style={thRight}>Executed</th>
            <th style={thRight}>Available</th>
            <th style={thRight}>Invoiced</th>
            <th style={thRight}>Receivables</th>
            <th style={th}>Status</th>
          </tr>
        </thead>
        <tbody>
          {uks.map((uk, idx) => {
            const m = metricsMap[uk.id]
            const badge = statusStyle[uk.status] ?? statusStyle.draft
            return (
              <tr
                key={uk.id}
                onClick={() => onSelectUK(uk.id)}
                style={{
                  background: idx % 2 === 0 ? '#fff' : '#FAFAFA',
                  cursor: 'pointer',
                  borderBottom: '1px solid #F0F0F2',
                  transition: 'background 0.12s',
                }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = '#FFF2EF'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = idx % 2 === 0 ? '#fff' : '#FAFAFA'}
              >
                <td style={{ padding: '12px 14px', fontFamily: 'monospace', fontSize: 12, fontWeight: 700, color: '#FF441F', whiteSpace: 'nowrap' }}>
                  {uk.id}
                </td>
                <td style={{ padding: '12px 14px', fontWeight: 600, color: '#1A1A1A' }}>{uk.companyToExecute}</td>
                <td style={{ padding: '12px 14px', color: '#6B6B6B' }}>{uk.companyToBill}</td>
                <td style={{ padding: '12px 14px', color: '#6B6B6B', whiteSpace: 'nowrap' }}>{countryFlag[uk.country]} {uk.country}</td>
                <td style={{ padding: '12px 14px', textAlign: 'right', fontFamily: 'monospace', fontSize: 12, color: '#1A1A1A' }}>
                  {formatUSD(toUSD(uk.budget, uk.currency))}
                </td>
                <td style={{ padding: '12px 14px', textAlign: 'right', fontFamily: 'monospace', fontSize: 12, color: '#1A1A1A' }}>
                  {m ? formatUSD(m.totalExecuted) : '—'}
                </td>
                <td style={{ padding: '12px 14px', textAlign: 'right', fontFamily: 'monospace', fontSize: 12, fontWeight: 700, color: m && m.availableBudget > 0 ? '#1A7A35' : '#AAAAB8' }}>
                  {m ? formatUSD(m.availableBudget) : '—'}
                </td>
                <td style={{ padding: '12px 14px', textAlign: 'right', fontFamily: 'monospace', fontSize: 12, color: '#1A1A1A' }}>
                  {m ? formatUSD(m.totalInvoiced) : '—'}
                </td>
                <td style={{ padding: '12px 14px', textAlign: 'right', fontFamily: 'monospace', fontSize: 12, fontWeight: 700, color: m && m.openReceivables > 0 ? '#1D4ED8' : '#AAAAB8' }}>
                  {m ? formatUSD(m.openReceivables) : '—'}
                </td>
                <td style={{ padding: '12px 14px' }}>
                  <span style={{ ...badge, fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 999 }}>
                    {ukStatusLabel[uk.status]}
                  </span>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
