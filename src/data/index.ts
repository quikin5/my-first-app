import type { ExecutionSupport, Invoice } from '../types'
import { mockUKs } from './mockUKs'
import { mockSupports } from './mockSupports'
import { mockInvoices } from './mockInvoices'

export { mockUKs, mockSupports, mockInvoices }

export const supportsByUK: Record<string, ExecutionSupport[]> = {}
for (const s of mockSupports) {
  if (!supportsByUK[s.ukId]) supportsByUK[s.ukId] = []
  supportsByUK[s.ukId].push(s)
}

export const invoicesByUK: Record<string, Invoice[]> = {}
for (const inv of mockInvoices) {
  if (!invoicesByUK[inv.ukId]) invoicesByUK[inv.ukId] = []
  invoicesByUK[inv.ukId].push(inv)
}
