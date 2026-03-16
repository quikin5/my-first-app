import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'

// Collected = green, Outstanding = orange
const COLORS = ['#34C85A', '#FF441F']

interface InvoiceStatusPieProps {
  data: Array<{ name: string; value: number }>
}

function fmt(value: number) {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`
  if (value >= 1_000) return `$${(value / 1_000).toFixed(0)}K`
  return `$${value}`
}

export default function InvoiceStatusPie({ data }: InvoiceStatusPieProps) {
  if (data.length === 0 || data.every(d => d.value === 0)) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 192, color: '#AAAAB8', fontSize: 13 }}>No invoice data</div>
  )

  return (
    <ResponsiveContainer width="100%" height={220}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="46%"
          innerRadius={58}
          outerRadius={88}
          paddingAngle={3}
          dataKey="value"
          label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
          labelLine={false}
        >
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip
          formatter={(v) => fmt(Number(v))}
          contentStyle={{ borderRadius: 10, border: 'none', boxShadow: '0 4px 16px rgba(0,0,0,0.12)', fontFamily: 'Poppins, sans-serif', fontSize: 12 }}
        />
        <Legend wrapperStyle={{ fontFamily: 'Poppins, sans-serif', fontSize: 12 }} />
      </PieChart>
    </ResponsiveContainer>
  )
}
