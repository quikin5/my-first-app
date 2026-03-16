import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from 'recharts'

interface ExecutionTrendLineProps {
  data: Array<{ month: string; executed: number; invoiced: number }>
}

function abbreviate(value: number) {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`
  if (value >= 1_000) return `${(value / 1_000).toFixed(0)}K`
  return String(value)
}

export default function ExecutionTrendLine({ data }: ExecutionTrendLineProps) {
  if (data.length === 0) return (
    <div className="flex items-center justify-center h-48 text-gray-400 text-sm">No trend data</div>
  )

  return (
    <ResponsiveContainer width="100%" height={220}>
      <LineChart data={data} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis dataKey="month" tick={{ fontSize: 11 }} />
        <YAxis tickFormatter={abbreviate} tick={{ fontSize: 11 }} />
        <Tooltip formatter={(v) => abbreviate(Number(v))} />
        <Legend />
        <Line type="monotone" dataKey="executed" name="Executed" stroke="#FF441F" strokeWidth={2} dot={{ r: 4 }} />
        <Line type="monotone" dataKey="invoiced" name="Invoiced" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} />
      </LineChart>
    </ResponsiveContainer>
  )
}
