import { useState } from 'react'
import TabBar from './components/layout/TabBar'
import OverviewPage from './pages/OverviewPage'
import DeepDivePage from './pages/DeepDivePage'
import { useFilters } from './hooks/useFilters'
import type { Country } from './types'

type Tab = 'overview' | 'deepdive'

// Rappi wordmark SVG (official letterform)
function RappiLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 36" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-label="Rappi">
      <text
        x="0" y="28"
        fontFamily="Poppins, system-ui, sans-serif"
        fontWeight="800"
        fontSize="32"
        fill="white"
        letterSpacing="-1"
      >
        rappi
      </text>
    </svg>
  )
}

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('overview')
  const [selectedUKId, setSelectedUKId] = useState<string | null>(null)
  const { filters, setCountries, setMakers } = useFilters()

  function handleSelectUK(ukId: string) {
    setSelectedUKId(ukId)
    setActiveTab('deepdive')
  }

  function handleCountriesChange(c: Country[]) {
    setCountries(c)
    setSelectedUKId(null)
  }

  return (
    <div className="min-h-screen" style={{ background: '#F4F4F6', fontFamily: 'Poppins, system-ui, sans-serif' }}>
      {/* Header */}
      <header style={{ background: '#FF441F' }} className="px-6 py-0 flex items-stretch shadow-lg">
        {/* Logo block */}
        <div className="flex items-center gap-3 py-4 pr-6" style={{ borderRight: '1px solid rgba(255,255,255,0.25)' }}>
          <RappiLogo className="h-7 w-auto" />
        </div>
        {/* Section label */}
        <div className="flex items-center px-6 gap-3">
          <div>
            <p className="text-white text-xs font-medium opacity-75 leading-none mb-0.5">B2B · Monetization</p>
            <p className="text-white text-sm font-bold leading-none">Finance Dashboard</p>
          </div>
        </div>
        {/* Right spacer / date */}
        <div className="ml-auto flex items-center">
          <span className="text-white text-xs opacity-60 font-medium">TRM: 2026-03-15</span>
        </div>
      </header>

      {/* Tab bar */}
      <TabBar activeTab={activeTab} onChange={setActiveTab} />

      {/* Page */}
      <main className="max-w-screen-xl mx-auto">
        {activeTab === 'overview' ? (
          <OverviewPage
            filters={filters}
            onCountriesChange={handleCountriesChange}
            onMakersChange={setMakers}
            onSelectUK={handleSelectUK}
          />
        ) : (
          <DeepDivePage
            filters={filters}
            selectedUKId={selectedUKId}
            onCountriesChange={handleCountriesChange}
            onMakersChange={setMakers}
            onSelectUK={setSelectedUKId}
          />
        )}
      </main>
    </div>
  )
}
