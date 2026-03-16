export type UKStatus =
  | 'draft'
  | 'pending_approval'
  | 'approved'
  | 'rejected'
  | 'closed'

export type Country = 'AR' | 'BR' | 'CL' | 'CO' | 'CR' | 'EC' | 'MX' | 'PE' | 'UY'

export type Currency = 'ARS' | 'BRL' | 'CLP' | 'COP' | 'CRC' | 'USD' | 'MXN' | 'PEN' | 'UYU'

export type ProductType =
  | 'sponsored_products'
  | 'sponsored_banners'
  | 'sponsored_media'
  | 'offline'
  | 'data_insights'
  | 'discounts'

export type SupportStatus =
  | 'requested'
  | 'active'
  | 'finished'
  | 'canceled'
  | 'expired'

export type InvoiceStatus = 'unpaid' | 'paid' | 'partially_paid' | 'anulled'

export interface UniqueKey {
  id: string
  companyToExecute: string
  companyToBill: string
  budget: number
  currency: Currency
  approvalDate: string
  status: UKStatus
  country: Country
}

export interface ExecutionSupport {
  id: string
  ukId: string
  productType: ProductType
  status: SupportStatus
  startDate: string
  endDate: string
  requestedValue: number
  executedValue: number
}

export interface Invoice {
  invoiceNumber: string
  ukId: string
  issueDate: string
  dueDate: string
  value: number
  status: InvoiceStatus
  amountPaid: number
}

export interface UKMetrics {
  ukId: string
  availableBudget: number
  uninvoicedExecution: number
  openReceivables: number
  totalInvoiced: number
  totalExecuted: number
  overdueAmount: number
}

export interface DashboardMetrics {
  availableBudget: number
  uninvoicedExecution: number
  openReceivables: number
  totalInvoiced: number
  totalExecuted: number
  overdueAmount: number
  ukMetrics: UKMetrics[]
}

export interface FilterState {
  countries: Country[]
  makers: string[]
}
