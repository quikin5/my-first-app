import type { Country } from '../../types'
import { countryFlag } from '../../utils/formatters'
import MultiSelectDropdown from './MultiSelectDropdown'

const ALL_COUNTRIES: Country[] = ['AR', 'BR', 'CL', 'CO', 'CR', 'EC', 'MX', 'PE', 'UY']

const options = ALL_COUNTRIES.map(c => ({
  value: c,
  label: c,
  prefix: countryFlag[c],
}))

interface CountryFilterProps {
  selected: Country[]
  onChange: (countries: Country[]) => void
}

export default function CountryFilter({ selected, onChange }: CountryFilterProps) {
  return (
    <MultiSelectDropdown
      label="Country"
      options={options}
      selected={selected}
      onChange={v => onChange(v as Country[])}
      searchPlaceholder="Search country…"
    />
  )
}
