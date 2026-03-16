import MultiSelectDropdown from './MultiSelectDropdown'

interface MakerFilterProps {
  selected: string[]
  options: string[]
  onChange: (makers: string[]) => void
}

export default function MakerFilter({ selected, options, onChange }: MakerFilterProps) {
  return (
    <MultiSelectDropdown
      label="Maker"
      options={options.map(m => ({ value: m, label: m }))}
      selected={selected}
      onChange={onChange}
      searchPlaceholder="Search maker…"
    />
  )
}
