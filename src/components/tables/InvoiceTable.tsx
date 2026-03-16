import type { Invoice, Currency } from '../../types'
import { formatUSD, toUSD, formatCurrency, formatDate, invoiceStatusLabel } from '../../utils/formatters'
import { isAfter, parseISO } from 'date-fns'

const statusStyle: Record<string, React.CSSProperties> = {
  paid:            { background: '#E8F8ED', color: '#1A7A35' },
  unpaid:          { background: '#FFE8E8', color: '#CC0000' },
  partially_paid:  { background: '#FFF8E1', color: '#7A6800' },
  anulled:         { background: '#F4F4F6', color: '#8A8A9A', textDecoration: 'line-through' },
}

const th: React.CSSProperties = {
  padding: '11px 14px', textAlign: 'left',
  fontSize: 11, fontWeight: 700, color: '#fff',
  textTransform: 'uppercase', letterSpacing: '0.06em', whiteSpace: 'nowrap',
}
const thRight: React.CSSProperties = { ...th, textAlign: 'right' }

interface InvoiceTableProps {
  invoices: Invoice[]
  currency: Currency
  today: Date
}

export default function InvoiceTable({ invoices, currency, today }: InvoiceTableProps) {
  if (invoices.length === 0) return (
    <div style={{ textAlign: 'center', padding: '32px 0', color: '#AAAAB8', fontSize: 13, fontFamily: 'Poppins, system-ui, sans-serif' }}>
      No invoices found
    </div>
  )

  return (
    <div style={{ borderRadius: 16, overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', fontFamily: 'Poppins, system-ui, sans-serif' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
        <thead>
          <tr style={{ background: '#FF441F' }}>
            <th style={th}>Invoice #</th>
            <th style={th}>Issue Date</th>
            <th style={th}>Due Date</th>
            <th style={thRight}>Value (USD)</th>
            <th style={thRight}>Collected (USD)</th>
            <th style={thRight}>Outstanding (USD)</th>
            <th style={th}>Status</th>
          </tr>
        </thead>
        <tbody>
          {invoices.map((inv, idx) => {
            const isOverdue = (inv.status === 'unpaid' || inv.status === 'partially_paid') && isAfter(today, parseISO(inv.dueDate))
            const outstandingUSD = toUSD(inv.value - inv.amountPaid, currency)
            const rowBg = isOverdue ? '#FFF8E1' : idx % 2 === 0 ? '#fff' : '#FAFAFA'
            const badge = statusStyle[inv.status] ?? statusStyle.unpaid

            return (
              <tr key={inv.invoiceNumber} style={{ background: rowBg, borderBottom: '1px solid #F0F0F2' }}>
                <td style={{ padding: '11px 14px', fontFamily: 'monospace', fontSize: 11, color: '#6B6B6B', fontWeight: 600 }}>
                  {inv.invoiceNumber}
                  {isOverdue && (
                    <span style={{ marginLeft: 8, fontSize: 10, fontWeight: 800, color: '#C2500A', background: '#FFE8D0', padding: '2px 6px', borderRadius: 4, fontFamily: 'Poppins, system-ui, sans-serif' }}>
                      OVERDUE
                    </span>
                  )}
                </td>
                <td style={{ padding: '11px 14px', color: '#6B6B6B', fontSize: 12 }}>{formatDate(inv.issueDate)}</td>
                <td style={{ padding: '11px 14px', fontSize: 12, fontWeight: isOverdue ? 700 : 400, color: isOverdue ? '#C2500A' : '#6B6B6B' }}>
                  {formatDate(inv.dueDate)}
                </td>
                <td style={{ padding: '11px 14px', textAlign: 'right' }}>
                  <span style={{ fontFamily: 'monospace', fontSize: 12, color: '#1A1A1A' }}>{formatUSD(toUSD(inv.value, currency))}</span>
                  <span style={{ display: 'block', fontSize: 10, color: '#AAAAB8' }}>{formatCurrency(inv.value, currency)}</span>
                </td>
                <td style={{ padding: '11px 14px', textAlign: 'right' }}>
                  <span style={{ fontFamily: 'monospace', fontSize: 12, color: '#1A7A35', fontWeight: 600 }}>{formatUSD(toUSD(inv.amountPaid, currency))}</span>
                  <span style={{ display: 'block', fontSize: 10, color: '#AAAAB8' }}>{formatCurrency(inv.amountPaid, currency)}</span>
                </td>
                <td style={{ padding: '11px 14px', textAlign: 'right', fontFamily: 'monospace', fontSize: 12, fontWeight: 700, color: outstandingUSD > 0 ? (isOverdue ? '#C2500A' : '#1D4ED8') : '#AAAAB8' }}>
                  {formatUSD(outstandingUSD)}
                </td>
                <td style={{ padding: '11px 14px' }}>
                  <span style={{ ...badge, fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 999 }}>
                    {invoiceStatusLabel[inv.status]}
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
