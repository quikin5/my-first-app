import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts'

// Rappi brand palette
const RAPPI_ORANGE = '#FF441F'
const RAPPI_YELLOW = '#FBDC25'
const RAPPI_GREEN  = '#34C85A'

interface BudgetBarChartProps {
  data: Array<{ country: string; available: number; committed: number; executed: number }>
}

function fmt(value: number) {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`
  if (value >= 1_000) return `$${(value / 1_000).toFixed(0)}K`
  return `$${value}`
}

export default function BudgetBarChart({ data }: BudgetBarChartProps) {
  if (data.length === 0) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 192, color: '#AAAAB8', fontSize: 13 }}>No data</div>
  )

  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={data} margin={{ top: 5, right: 10, left: 10, bottom: 5 }} barCategoryGap="30%">
        <XAxis dataKey="country" tick={{ fontSize: 12, fontFamily: 'Poppins, sans-serif', fill: '#6B6B6B' }} axisLine={false} tickLine={false} />
        <YAxis tickFormatter={fmt} tick={{ fontSize: 11, fontFamily: 'Poppins, sans-serif', fill: '#AAAAB8' }} axisLine={false} tickLine={false} />
        <Tooltip
          formatter={(v) => fmt(Number(v))}
          contentStyle={{ borderRadius: 10, border: 'none', boxShadow: '0 4px 16px rgba(0,0,0,0.12)', fontFamily: 'Poppins, sans-serif', fontSize: 12 }}
          cursor={{ fill: 'rgba(255,68,31,0.05)' }}
        />
        <Legend wrapperStyle={{ fontFamily: 'Poppins, sans-serif', fontSize: 12 }} />
        <Bar dataKey="available" name="Available"  fill={RAPPI_GREEN}  radius={[4, 4, 0, 0]} />
        <Bar dataKey="committed" name="Committed"  fill={RAPPI_YELLOW} radius={[4, 4, 0, 0]} />
        <Bar dataKey="executed"  name="Executed"   fill={RAPPI_ORANGE} radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
