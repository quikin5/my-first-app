import type { FilterState, Country } from '../types'
import { mockUKs } from '../data'
import { useMetrics } from '../hooks/useMetrics'
import { filterUKs } from '../utils/filters'
import CountryFilter from '../components/filters/CountryFilter'
import MakerFilter from '../components/filters/MakerFilter'
import KpiGrid from '../components/kpi/KpiGrid'
import UKSearch from '../components/deepdive/UKSearch'
import UKInfoCard from '../components/deepdive/UKInfoCard'
import SupportTable from '../components/tables/SupportTable'
import InvoiceTable from '../components/tables/InvoiceTable'

interface DeepDivePageProps {
  filters: FilterState
  selectedUKId: string | null
  onCountriesChange: (c: Country[]) => void
  onMakersChange: (m: string[]) => void
  onSelectUK: (ukId: string) => void
}

const TODAY = new Date()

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
  margin: '0 0 12px',
  letterSpacing: '-0.01em',
}

export default function DeepDivePage({
  filters,
  selectedUKId,
  onCountriesChange,
  onMakersChange,
  onSelectUK,
}: DeepDivePageProps) {
  const { filteredSupports, filteredInvoices, availableMakers, metrics } = useMetrics(
    filters,
    selectedUKId ?? undefined
  )

  const selectedUK = selectedUKId ? mockUKs.find(uk => uk.id === selectedUKId) ?? null : null
  const searchableUKs = filterUKs(mockUKs, filters)

  return (
    <div style={{ padding: '24px 24px 48px', display: 'flex', flexDirection: 'column', gap: 24 }}>

      {/* Filter + search card */}
      <div style={{ ...card, padding: '16px 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: '#AAAAB8', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Filters
          </span>
          <CountryFilter selected={filters.countries} onChange={onCountriesChange} />
          <MakerFilter selected={filters.makers} options={availableMakers} onChange={onMakersChange} />
          <div style={{ marginLeft: 'auto' }}>
            <UKSearch uks={searchableUKs} selectedId={selectedUKId} onSelect={onSelectUK} />
          </div>
        </div>
      </div>

      {!selectedUK ? (
        <div style={{ textAlign: 'center', padding: '80px 0', color: '#AAAAB8', fontFamily: 'Poppins, system-ui, sans-serif' }}>
          <p style={{ fontSize: 48, margin: '0 0 12px' }}>🔎</p>
          <p style={{ fontSize: 18, fontWeight: 700, color: '#555', margin: '0 0 6px' }}>Select a UK to deep dive</p>
          <p style={{ fontSize: 13, margin: 0 }}>Search by UK ID or maker name above</p>
        </div>
      ) : (
        <>
          <UKInfoCard uk={selectedUK} />

          <div>
            <h2 style={sectionTitle}>
              UK Metrics
              <span style={{ fontSize: 11, fontWeight: 500, color: '#AAAAB8', marginLeft: 8 }}>All values in USD</span>
            </h2>
            <KpiGrid metrics={metrics} />
          </div>

          <div>
            <h2 style={sectionTitle}>
              Execution Supports
              <span style={{ fontSize: 11, fontWeight: 500, color: '#AAAAB8', marginLeft: 8 }}>({filteredSupports.length})</span>
            </h2>
            <SupportTable supports={filteredSupports} currency={selectedUK.currency} />
          </div>

          <div>
            <h2 style={sectionTitle}>
              Invoices
              <span style={{ fontSize: 11, fontWeight: 500, color: '#AAAAB8', marginLeft: 8 }}>({filteredInvoices.length})</span>
            </h2>
            <InvoiceTable invoices={filteredInvoices} currency={selectedUK.currency} today={TODAY} />
          </div>
        </>
      )}
    </div>
  )
}
