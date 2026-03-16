import type { UniqueKey, Country, FilterState } from '../types'

export function filterUKs(uks: UniqueKey[], filters: FilterState): UniqueKey[] {
  return uks.filter(uk => {
    if (filters.countries.length > 0 && !filters.countries.includes(uk.country)) return false
    if (filters.makers.length > 0 && !filters.makers.includes(uk.companyToExecute)) return false
    return true
  })
}

export function getAvailableMakers(uks: UniqueKey[], selectedCountries: Country[]): string[] {
  const scope = selectedCountries.length > 0
    ? uks.filter(uk => selectedCountries.includes(uk.country))
    : uks
  return Array.from(new Set(scope.map(uk => uk.companyToExecute))).sort()
}
