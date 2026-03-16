import KpiCard from './KpiCard'
import type { DashboardMetrics } from '../../types'
import { formatUSD } from '../../utils/formatters'

interface KpiGridProps {
  metrics: DashboardMetrics
}

export default function KpiGrid({ metrics }: KpiGridProps) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
      <KpiCard
        label="Available to Execute"
        displayValue={formatUSD(metrics.availableBudget)}
        subLabel="Remaining approved budget"
        highlight="primary"
        icon="💰"
      />
      <KpiCard
        label="Uninvoiced Execution"
        displayValue={formatUSD(metrics.uninvoicedExecution)}
        subLabel="Finished spend without invoice"
        highlight="warning"
        icon="🧾"
      />
      <KpiCard
        label="Open Receivables"
        displayValue={formatUSD(metrics.openReceivables)}
        subLabel="Unpaid + partially paid invoices"
        highlight="info"
        icon="📬"
      />
      <KpiCard
        label="Overdue Amount"
        displayValue={formatUSD(metrics.overdueAmount)}
        subLabel="Past due date, not collected"
        highlight="danger"
        icon="⚠️"
      />
      <KpiCard
        label="Total Executed"
        displayValue={formatUSD(metrics.totalExecuted)}
        subLabel="Cumulative executed spend"
        highlight="neutral"
        icon="📊"
      />
      <KpiCard
        label="Total Invoiced"
        displayValue={formatUSD(metrics.totalInvoiced)}
        subLabel="Sum of non-anulled invoices"
        highlight="success"
        icon="📋"
      />
    </div>
  )
}
