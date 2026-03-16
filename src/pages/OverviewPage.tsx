import type { FilterState, Country } from '../types'
import { useMetrics } from '../hooks/useMetrics'
import CountryFilter from '../components/filters/CountryFilter'
import MakerFilter from '../components/filters/MakerFilter'
import KpiGrid from '../components/kpi/KpiGrid'
import BudgetBarChart from '../components/charts/BudgetBarChart'
import InvoiceStatusPie from '../components/charts/InvoiceStatusPie'
import MonthlyTrendChart from '../components/charts/MonthlyTrendChart'
import UKTable from '../components/tables/UKTable'
import { getBudgetByCountry, getInvoiceStatusBreakdown, getMonthlyTrend } from '../utils/metrics'

interface OverviewPageProps {
  filters: FilterState
  onCountriesChange: (c: Country[]) => void
  onMakersChange: (m: string[]) => void
  onSelectUK: (ukId: string) => void
}

const card: React.CSSProperties = {
  background: '#fff',
  borderRadius: 16,
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  padding: '20px 24px',
  fontFamily: 'Poppins, system-ui, sans-serif',
}

const sectionTitle: React.CSSProperties = {
  fontSize: 13,
  fontWeight: 700,
  color: '#1A1A1A',
  margin: '0 0 16px',
  letterSpacing: '-0.01em',
}

const chartTitle: React.CSSProperties = {
  fontSize: 12,
  fontWeight: 700,
  color: '#8A8A9A',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
  margin: '0 0 12px',
}

export default function OverviewPage({ filters, onCountriesChange, onMakersChange, onSelectUK }: OverviewPageProps) {
  const { metrics, filteredUKs, filteredSupports, filteredInvoices, availableMakers } = useMetrics(filters)

  const budgetByCountry = getBudgetByCountry(filteredUKs, filteredSupports, metrics.ukMetrics)
  const invoicePieData = getInvoiceStatusBreakdown(filteredUKs, filteredInvoices)
  const trendData = getMonthlyTrend(filteredUKs, filteredSupports, filteredInvoices)

  return (
    <div style={{ padding: '24px 24px 48px', display: 'flex', flexDirection: 'column', gap: 24 }}>

      {/* Filter card */}
      <div style={{ ...card, padding: '16px 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: '#AAAAB8', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Filters
          </span>
          <CountryFilter selected={filters.countries} onChange={onCountriesChange} />
          <MakerFilter selected={filters.makers} options={availableMakers} onChange={onMakersChange} />
          <span style={{ marginLeft: 'auto', fontSize: 11, color: '#AAAAB8', fontWeight: 500, whiteSpace: 'nowrap' }}>
            {filteredUKs.length} UK{filteredUKs.length !== 1 ? 's' : ''} · All values in USD
          </span>
        </div>
      </div>

      {/* KPIs */}
      <div>
        <h2 style={sectionTitle}>Key Metrics</h2>
        <KpiGrid metrics={metrics} />
      </div>

      {/* Charts row */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24 }}>
        <div style={card}>
          <p style={chartTitle}>Budget by Country (USD)</p>
          <BudgetBarChart data={budgetByCountry} />
        </div>
        <div style={card}>
          <p style={chartTitle}>Invoice Collection Status</p>
          <InvoiceStatusPie data={invoicePieData} />
        </div>
      </div>

      {/* Monthly trend */}
      <div style={card}>
        <p style={chartTitle}>Monthly — Executed · Invoiced · Collected (USD)</p>
        <MonthlyTrendChart data={trendData} />
      </div>

      {/* UK Table */}
      <div>
        <h2 style={sectionTitle}>All UKs</h2>
        <UKTable uks={filteredUKs} ukMetrics={metrics.ukMetrics} onSelectUK={onSelectUK} />
      </div>
    </div>
  )
}
