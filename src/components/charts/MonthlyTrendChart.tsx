import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from 'recharts'

const RAPPI_ORANGE = '#FF441F'
const RAPPI_YELLOW = '#D4B800'   // darkened for visibility on white
const RAPPI_GREEN  = '#34C85A'

interface MonthlyTrendChartProps {
  data: Array<{ month: string; executed: number; invoiced: number; collected: number }>
}

function fmt(value: number) {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`
  if (value >= 1_000) return `$${(value / 1_000).toFixed(0)}K`
  return `$${value}`
}

export default function MonthlyTrendChart({ data }: MonthlyTrendChartProps) {
  if (data.length === 0) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 192, color: '#AAAAB8', fontSize: 13 }}>No data</div>
  )

  return (
    <ResponsiveContainer width="100%" height={240}>
      <LineChart data={data} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="4 4" stroke="#F0F0F2" vertical={false} />
        <XAxis dataKey="month" tick={{ fontSize: 11, fontFamily: 'Poppins, sans-serif', fill: '#6B6B6B' }} axisLine={false} tickLine={false} />
        <YAxis tickFormatter={fmt} tick={{ fontSize: 11, fontFamily: 'Poppins, sans-serif', fill: '#AAAAB8' }} axisLine={false} tickLine={false} />
        <Tooltip
          formatter={(v) => fmt(Number(v))}
          contentStyle={{ borderRadius: 10, border: 'none', boxShadow: '0 4px 16px rgba(0,0,0,0.12)', fontFamily: 'Poppins, sans-serif', fontSize: 12 }}
          cursor={{ stroke: '#FF441F', strokeWidth: 1, strokeDasharray: '4 4' }}
        />
        <Legend wrapperStyle={{ fontFamily: 'Poppins, sans-serif', fontSize: 12 }} />
        <Line type="monotone" dataKey="executed"  name="Executed"  stroke={RAPPI_ORANGE} strokeWidth={2.5} dot={{ r: 4, fill: RAPPI_ORANGE, strokeWidth: 0 }} activeDot={{ r: 6 }} />
        <Line type="monotone" dataKey="invoiced"  name="Invoiced"  stroke={RAPPI_YELLOW} strokeWidth={2.5} dot={{ r: 4, fill: RAPPI_YELLOW, strokeWidth: 0 }} activeDot={{ r: 6 }} />
        <Line type="monotone" dataKey="collected" name="Collected" stroke={RAPPI_GREEN}  strokeWidth={2.5} dot={{ r: 4, fill: RAPPI_GREEN,  strokeWidth: 0 }} activeDot={{ r: 6 }} />
      </LineChart>
    </ResponsiveContainer>
  )
}
