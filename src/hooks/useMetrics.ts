import { useMemo } from 'react'
import { mockUKs, mockSupports, mockInvoices } from '../data'
import { filterUKs, getAvailableMakers } from '../utils/filters'
import { computeMetrics } from '../utils/metrics'
import type { FilterState } from '../types'

const TODAY = new Date()

export function useMetrics(filters: FilterState, ukId?: string) {
  return useMemo(() => {
    let filteredUKs = filterUKs(mockUKs, filters)

    // For deep dive: narrow to single UK
    if (ukId) {
      filteredUKs = filteredUKs.filter(uk => uk.id === ukId)
    }

    const ukIds = new Set(filteredUKs.map(uk => uk.id))
    const filteredSupports = mockSupports.filter(s => ukIds.has(s.ukId))
    const filteredInvoices = mockInvoices.filter(inv => ukIds.has(inv.ukId))

    const metrics = computeMetrics(filteredUKs, filteredSupports, filteredInvoices, TODAY)
    const availableMakers = getAvailableMakers(mockUKs, filters.countries)

    return { metrics, filteredUKs, filteredSupports, filteredInvoices, availableMakers }
  }, [filters, ukId])
}
