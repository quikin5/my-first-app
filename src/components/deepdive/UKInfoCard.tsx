import type { UniqueKey } from '../../types'
import { formatCurrency, formatUSD, toUSD, formatDate, ukStatusLabel, countryFlag } from '../../utils/formatters'

const statusStyle: Record<string, React.CSSProperties> = {
  approved:         { background: '#E8F8ED', color: '#1A7A35', border: '1px solid #34C85A' },
  closed:           { background: '#E8F0FF', color: '#1D4ED8', border: '1px solid #93C5FD' },
  pending_approval: { background: '#FFF8E1', color: '#7A6800', border: '1px solid #FBDC25' },
  draft:            { background: '#F4F4F6', color: '#6B6B6B', border: '1px solid #D0D0D8' },
  rejected:         { background: '#FFE8E8', color: '#CC0000', border: '1px solid #FF4242' },
}

interface UKInfoCardProps {
  uk: UniqueKey
}

export default function UKInfoCard({ uk }: UKInfoCardProps) {
  const badgeStyle = statusStyle[uk.status] ?? statusStyle.draft
  return (
    <div style={{
      background: 'linear-gradient(135deg, #FF441F 0%, #FF6B4A 100%)',
      borderRadius: 16,
      padding: '24px 28px',
      color: '#fff',
      boxShadow: '0 4px 20px rgba(255,68,31,0.35)',
      fontFamily: 'Poppins, system-ui, sans-serif',
    }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 16, alignItems: 'flex-start' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
            <span style={{ fontFamily: 'monospace', fontSize: 14, fontWeight: 700, background: 'rgba(255,255,255,0.2)', padding: '2px 10px', borderRadius: 6 }}>
              {uk.id}
            </span>
            <span style={{ ...badgeStyle, fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 999 }}>
              {ukStatusLabel[uk.status]}
            </span>
          </div>
          <h2 style={{ fontSize: 22, fontWeight: 800, margin: '0 0 4px', letterSpacing: '-0.02em' }}>{uk.companyToExecute}</h2>
          <p style={{ fontSize: 13, margin: 0, opacity: 0.85 }}>
            Billed to: <strong>{uk.companyToBill}</strong>
          </p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <p style={{ fontSize: 28, fontWeight: 800, margin: '0 0 2px', letterSpacing: '-0.03em' }}>
            {formatUSD(toUSD(uk.budget, uk.currency))}
          </p>
          <p style={{ fontSize: 12, margin: 0, opacity: 0.75 }}>
            {formatCurrency(uk.budget, uk.currency)} · {uk.currency}
          </p>
        </div>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 28, marginTop: 20, borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: 16 }}>
        <div>
          <p style={{ fontSize: 11, opacity: 0.7, margin: '0 0 3px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Country</p>
          <p style={{ fontSize: 14, fontWeight: 700, margin: 0 }}>{countryFlag[uk.country]} {uk.country}</p>
        </div>
        <div>
          <p style={{ fontSize: 11, opacity: 0.7, margin: '0 0 3px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Approval Date</p>
          <p style={{ fontSize: 14, fontWeight: 700, margin: 0 }}>{formatDate(uk.approvalDate)}</p>
        </div>
        <div>
          <p style={{ fontSize: 11, opacity: 0.7, margin: '0 0 3px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Currency</p>
          <p style={{ fontSize: 14, fontWeight: 700, margin: 0 }}>{uk.currency}</p>
        </div>
      </div>
    </div>
  )
}
