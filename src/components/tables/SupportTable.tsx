import type { ExecutionSupport, Currency } from '../../types'
import { formatUSD, toUSD, formatCurrency, formatDate, supportStatusLabel, productTypeLabel } from '../../utils/formatters'

const statusStyle: Record<string, React.CSSProperties> = {
  active:    { background: '#E8F8ED', color: '#1A7A35' },
  finished:  { background: '#E8F0FF', color: '#1D4ED8' },
  requested: { background: '#F3E8FF', color: '#6B21A8' },
  canceled:  { background: '#F4F4F6', color: '#6B6B6B' },
  expired:   { background: '#FFF2E8', color: '#C2500A' },
}

const th: React.CSSProperties = {
  padding: '11px 14px', textAlign: 'left',
  fontSize: 11, fontWeight: 700, color: '#fff',
  textTransform: 'uppercase', letterSpacing: '0.06em', whiteSpace: 'nowrap',
}
const thRight: React.CSSProperties = { ...th, textAlign: 'right' }

interface SupportTableProps {
  supports: ExecutionSupport[]
  currency: Currency
}

export default function SupportTable({ supports, currency }: SupportTableProps) {
  if (supports.length === 0) return (
    <div style={{ textAlign: 'center', padding: '32px 0', color: '#AAAAB8', fontSize: 13, fontFamily: 'Poppins, system-ui, sans-serif' }}>
      No execution supports found
    </div>
  )

  return (
    <div style={{ borderRadius: 16, overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', fontFamily: 'Poppins, system-ui, sans-serif' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
        <thead>
          <tr style={{ background: '#FF441F' }}>
            <th style={th}>ID</th>
            <th style={th}>Product Type</th>
            <th style={th}>Status</th>
            <th style={th}>Start</th>
            <th style={th}>End</th>
            <th style={thRight}>Requested (USD)</th>
            <th style={thRight}>Executed (USD)</th>
            <th style={thRight}>Gap (USD)</th>
          </tr>
        </thead>
        <tbody>
          {supports.map((s, idx) => {
            const reqUSD = toUSD(s.requestedValue, currency)
            const execUSD = toUSD(s.executedValue, currency)
            const gapUSD = reqUSD - execUSD
            const badge = statusStyle[s.status] ?? statusStyle.canceled
            return (
              <tr
                key={s.id}
                style={{ background: idx % 2 === 0 ? '#fff' : '#FAFAFA', borderBottom: '1px solid #F0F0F2' }}
              >
                <td style={{ padding: '11px 14px', fontFamily: 'monospace', fontSize: 11, color: '#8A8A9A', fontWeight: 600 }}>{s.id}</td>
                <td style={{ padding: '11px 14px', color: '#1A1A1A' }}>{productTypeLabel[s.productType]}</td>
                <td style={{ padding: '11px 14px' }}>
                  <span style={{ ...badge, fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 999 }}>
                    {supportStatusLabel[s.status]}
                  </span>
                </td>
                <td style={{ padding: '11px 14px', color: '#6B6B6B', fontSize: 12 }}>{formatDate(s.startDate)}</td>
                <td style={{ padding: '11px 14px', color: '#6B6B6B', fontSize: 12 }}>{formatDate(s.endDate)}</td>
                <td style={{ padding: '11px 14px', textAlign: 'right' }}>
                  <span style={{ fontFamily: 'monospace', fontSize: 12, color: '#1A1A1A' }}>{formatUSD(reqUSD)}</span>
                  <span style={{ display: 'block', fontSize: 10, color: '#AAAAB8' }}>{formatCurrency(s.requestedValue, currency)}</span>
                </td>
                <td style={{ padding: '11px 14px', textAlign: 'right' }}>
                  <span style={{ fontFamily: 'monospace', fontSize: 12, color: '#1A1A1A' }}>{formatUSD(execUSD)}</span>
                  <span style={{ display: 'block', fontSize: 10, color: '#AAAAB8' }}>{formatCurrency(s.executedValue, currency)}</span>
                </td>
                <td style={{ padding: '11px 14px', textAlign: 'right', fontFamily: 'monospace', fontSize: 12, fontWeight: 700, color: gapUSD > 0 ? '#C2500A' : '#1A7A35' }}>
                  {formatUSD(gapUSD)}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
