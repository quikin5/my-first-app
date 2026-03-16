import type { UniqueKey, ExecutionSupport, Invoice, DashboardMetrics, UKMetrics } from '../types'
import { isAfter, parseISO } from 'date-fns'
import { toUSD } from './formatters'

export function computeMetrics(
  uks: UniqueKey[],
  supports: ExecutionSupport[],
  invoices: Invoice[],
  today: Date
): DashboardMetrics {
  const ukIds = new Set(uks.map(u => u.id))

  const filteredSupports = supports.filter(s => ukIds.has(s.ukId))
  const filteredInvoices = invoices.filter(inv => ukIds.has(inv.ukId))

  const supportsByUK: Record<string, ExecutionSupport[]> = {}
  for (const s of filteredSupports) {
    if (!supportsByUK[s.ukId]) supportsByUK[s.ukId] = []
    supportsByUK[s.ukId].push(s)
  }
  const invoicesByUK: Record<string, Invoice[]> = {}
  for (const inv of filteredInvoices) {
    if (!invoicesByUK[inv.ukId]) invoicesByUK[inv.ukId] = []
    invoicesByUK[inv.ukId].push(inv)
  }

  const ukMetrics: UKMetrics[] = []
  let availableBudget = 0
  let uninvoicedExecution = 0
  let openReceivables = 0
  let totalInvoiced = 0
  let totalExecuted = 0
  let overdueAmount = 0

  for (const uk of uks) {
    const cur = uk.currency
    const ukSupports = supportsByUK[uk.id] ?? []
    const ukInvoices = invoicesByUK[uk.id] ?? []

    // KPI 1: Available budget (approved UKs only) — in USD
    let ukAvailableBudget = 0
    if (uk.status === 'approved') {
      const committed = ukSupports
        .filter(s => s.status !== 'canceled' && s.status !== 'expired')
        .reduce((sum, s) => sum + s.requestedValue, 0)
      ukAvailableBudget = toUSD(Math.max(0, uk.budget - committed), cur)
    }

    // KPI 5: Total executed — in USD
    const ukTotalExecuted = ukSupports
      .filter(s => s.status === 'finished' || s.status === 'expired' || s.status === 'active')
      .reduce((sum, s) => sum + toUSD(s.executedValue, cur), 0)

    // KPI 2: Uninvoiced execution — in USD
    const finishedExecuted = ukSupports
      .filter(s => s.status === 'finished' || s.status === 'expired')
      .reduce((sum, s) => sum + toUSD(s.executedValue, cur), 0)
    const invoicedTotal = ukInvoices
      .filter(inv => inv.status !== 'anulled')
      .reduce((sum, inv) => sum + toUSD(inv.value, cur), 0)
    const ukUninvoiced = Math.max(0, finishedExecuted - invoicedTotal)

    // KPI 3 & 6: Open receivables and overdue — in USD
    let ukOpenReceivables = 0
    let ukOverdueAmount = 0
    for (const inv of ukInvoices) {
      if (inv.status === 'unpaid' || inv.status === 'partially_paid') {
        const outstanding = toUSD(inv.value - inv.amountPaid, cur)
        ukOpenReceivables += outstanding
        if (isAfter(today, parseISO(inv.dueDate))) {
          ukOverdueAmount += outstanding
        }
      }
    }

    // KPI 4: Total invoiced — in USD
    const ukTotalInvoiced = ukInvoices
      .filter(inv => inv.status !== 'anulled')
      .reduce((sum, inv) => sum + toUSD(inv.value, cur), 0)

    ukMetrics.push({
      ukId: uk.id,
      availableBudget: ukAvailableBudget,
      uninvoicedExecution: ukUninvoiced,
      openReceivables: ukOpenReceivables,
      totalInvoiced: ukTotalInvoiced,
      totalExecuted: ukTotalExecuted,
      overdueAmount: ukOverdueAmount,
    })

    availableBudget += ukAvailableBudget
    uninvoicedExecution += ukUninvoiced
    openReceivables += ukOpenReceivables
    totalInvoiced += ukTotalInvoiced
    totalExecuted += ukTotalExecuted
    overdueAmount += ukOverdueAmount
  }

  return { availableBudget, uninvoicedExecution, openReceivables, totalInvoiced, totalExecuted, overdueAmount, ukMetrics }
}

// Bar chart: budget by country in USD
export function getBudgetByCountry(
  uks: UniqueKey[],
  supports: ExecutionSupport[],
  ukMetricsList: UKMetrics[]
) {
  const metricsMap: Record<string, UKMetrics> = {}
  for (const m of ukMetricsList) metricsMap[m.ukId] = m

  const byCountry: Record<string, { available: number; committed: number; executed: number }> = {}

  for (const uk of uks.filter(u => u.status === 'approved' || u.status === 'closed')) {
    if (!byCountry[uk.country]) byCountry[uk.country] = { available: 0, committed: 0, executed: 0 }
    const m = metricsMap[uk.id]
    if (!m) continue
    const committed = supports
      .filter(s => s.ukId === uk.id && s.status !== 'canceled' && s.status !== 'expired')
      .reduce((sum, s) => sum + toUSD(s.requestedValue, uk.currency), 0)
    byCountry[uk.country].available += m.availableBudget
    byCountry[uk.country].committed += committed
    byCountry[uk.country].executed += m.totalExecuted
  }

  return Object.entries(byCountry).map(([country, vals]) => ({ country, ...vals }))
}

// Pie chart: invoice collection status in USD
export function getInvoiceStatusBreakdown(uks: UniqueKey[], invoices: Invoice[]) {
  const currencyMap = Object.fromEntries(uks.map(u => [u.id, u.currency]))
  let collected = 0
  let outstanding = 0

  for (const inv of invoices) {
    if (inv.status === 'anulled') continue
    const cur = currencyMap[inv.ukId]
    if (!cur) continue
    collected += toUSD(inv.amountPaid, cur)
    outstanding += toUSD(inv.value - inv.amountPaid, cur)
  }

  return [
    { name: 'Collected', value: collected },
    { name: 'Outstanding', value: outstanding },
  ].filter(d => d.value > 0)
}

// Line chart: executed, invoiced, collected by month — all in USD
export function getMonthlyTrend(uks: UniqueKey[], supports: ExecutionSupport[], invoices: Invoice[]) {
  const currencyMap = Object.fromEntries(uks.map(u => [u.id, u.currency]))
  const monthMap: Record<string, { executed: number; invoiced: number; collected: number }> = {}

  function ensure(month: string) {
    if (!monthMap[month]) monthMap[month] = { executed: 0, invoiced: 0, collected: 0 }
  }

  for (const s of supports) {
    if (s.status !== 'finished' && s.status !== 'expired') continue
    const cur = currencyMap[s.ukId]
    if (!cur) continue
    const month = s.endDate.slice(0, 7)
    ensure(month)
    monthMap[month].executed += toUSD(s.executedValue, cur)
  }

  for (const inv of invoices) {
    if (inv.status === 'anulled') continue
    const cur = currencyMap[inv.ukId]
    if (!cur) continue
    const month = inv.issueDate.slice(0, 7)
    ensure(month)
    monthMap[month].invoiced += toUSD(inv.value, cur)
    monthMap[month].collected += toUSD(inv.amountPaid, cur)
  }

  return Object.entries(monthMap)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, vals]) => ({
      month,
      executed: Math.round(vals.executed),
      invoiced: Math.round(vals.invoiced),
      collected: Math.round(vals.collected),
    }))
}
