import type { Currency, InvoiceStatus, SupportStatus, UKStatus, Country } from '../types'

// Exchange rates as of 2026-03-15: units of local currency per 1 USD
export const FX_RATES: Record<Currency, number> = {
  USD: 1,
  ARS: 1393.0,
  BRL: 5.302,
  CLP: 915.0,
  COP: 3693.0,
  CRC: 471.0,
  MXN: 17.921,
  PEN: 3.459,
  UYU: 40.372,
}

export function toUSD(value: number, currency: Currency): number {
  return value / FX_RATES[currency]
}

export function formatUSD(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatCurrency(value: number, currency: Currency): string {
  const localeMap: Record<Currency, string> = {
    ARS: 'es-AR', BRL: 'pt-BR', CLP: 'es-CL', COP: 'es-CO',
    CRC: 'es-CR', USD: 'en-US', MXN: 'es-MX', PEN: 'es-PE', UYU: 'es-UY',
  }
  return new Intl.NumberFormat(localeMap[currency], {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(value)
}

export function formatDate(iso: string): string {
  if (!iso) return '—'
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
  })
}

export function formatPercent(ratio: number): string {
  return `${(ratio * 100).toFixed(1)}%`
}

export const ukStatusLabel: Record<UKStatus, string> = {
  draft: 'Draft',
  pending_approval: 'Pending Approval',
  approved: 'Approved',
  rejected: 'Rejected',
  closed: 'Closed',
}

export const ukStatusColor: Record<UKStatus, string> = {
  draft: 'bg-gray-100 text-gray-700',
  pending_approval: 'bg-amber-100 text-amber-800',
  approved: 'bg-green-100 text-green-800',
  rejected: 'bg-red-100 text-red-800',
  closed: 'bg-blue-100 text-blue-800',
}

export const supportStatusLabel: Record<SupportStatus, string> = {
  requested: 'Requested',
  active: 'Active',
  finished: 'Finished',
  canceled: 'Canceled',
  expired: 'Expired',
}

export const supportStatusColor: Record<SupportStatus, string> = {
  requested: 'bg-purple-100 text-purple-800',
  active: 'bg-green-100 text-green-800',
  finished: 'bg-blue-100 text-blue-800',
  canceled: 'bg-gray-100 text-gray-700',
  expired: 'bg-orange-100 text-orange-800',
}

export const invoiceStatusLabel: Record<InvoiceStatus, string> = {
  unpaid: 'Unpaid',
  paid: 'Paid',
  partially_paid: 'Partial',
  anulled: 'Anulled',
}

export const invoiceStatusColor: Record<InvoiceStatus, string> = {
  unpaid: 'bg-red-100 text-red-800',
  paid: 'bg-green-100 text-green-800',
  partially_paid: 'bg-amber-100 text-amber-800',
  anulled: 'bg-gray-100 text-gray-500 line-through',
}

export const productTypeLabel: Record<string, string> = {
  sponsored_products: 'Sponsored Products',
  sponsored_banners: 'Sponsored Banners',
  sponsored_media: 'Sponsored Media',
  offline: 'Offline',
  data_insights: 'Data & Insights',
  discounts: 'Discounts',
}

export const countryFlag: Record<Country, string> = {
  AR: '🇦🇷', BR: '🇧🇷', CL: '🇨🇱', CO: '🇨🇴',
  CR: '🇨🇷', EC: '🇪🇨', MX: '🇲🇽', PE: '🇵🇪', UY: '🇺🇾',
}
