import { useState } from 'react'
import type { Country, FilterState } from '../types'

export function useFilters() {
  const [filters, setFilters] = useState<FilterState>({ countries: [], makers: [] })

  function setCountries(countries: Country[]) {
    setFilters(f => ({ ...f, countries, makers: [] }))
  }

  function setMakers(makers: string[]) {
    setFilters(f => ({ ...f, makers }))
  }

  function resetFilters() {
    setFilters({ countries: [], makers: [] })
  }

  return { filters, setCountries, setMakers, resetFilters }
}
