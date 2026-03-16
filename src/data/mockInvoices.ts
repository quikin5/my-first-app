import type { Invoice } from '../types'

// Invoices only for UKs that have finished/expired supports
// Closed UKs with finished supports: P-100002, P-100007, P-100012, P-100014, P-100016, P-100020, P-100025, P-100029, P-100030, P-100034, P-100038

export const mockInvoices: Invoice[] = [
  // P-100002 (AR, ARS) - finished exec 340k+185k=525k
  { invoiceNumber: 'INV-10020001', ukId: 'P-100002', issueDate: '2025-03-15', dueDate: '2025-04-14', value: 340000, status: 'paid', amountPaid: 340000 },
  { invoiceNumber: 'INV-10020002', ukId: 'P-100002', issueDate: '2025-03-20', dueDate: '2025-04-19', value: 185000, status: 'unpaid', amountPaid: 0 },

  // P-100007 (BR, BRL) - finished exec 295k+230k=525k
  { invoiceNumber: 'INV-10070001', ukId: 'P-100007', issueDate: '2025-03-01', dueDate: '2025-03-31', value: 295000, status: 'paid', amountPaid: 295000 },
  { invoiceNumber: 'INV-10070002', ukId: 'P-100007', issueDate: '2025-04-05', dueDate: '2025-05-05', value: 150000, status: 'partially_paid', amountPaid: 100000 },

  // P-100012 (CL, CLP) - finished exec 17.5M+14.2M=31.7M
  { invoiceNumber: 'INV-10120001', ukId: 'P-100012', issueDate: '2025-02-05', dueDate: '2025-03-07', value: 17500000, status: 'paid', amountPaid: 17500000 },
  { invoiceNumber: 'INV-10120002', ukId: 'P-100012', issueDate: '2025-03-10', dueDate: '2025-04-09', value: 14200000, status: 'unpaid', amountPaid: 0 },

  // P-100014 (CL, CLP) - finished exec 24.5M+19M=43.5M
  { invoiceNumber: 'INV-10140001', ukId: 'P-100014', issueDate: '2025-04-05', dueDate: '2025-05-05', value: 24500000, status: 'partially_paid', amountPaid: 12000000 },
  { invoiceNumber: 'INV-10140002', ukId: 'P-100014', issueDate: '2026-02-20', dueDate: '2026-05-20', value: 19000000, status: 'unpaid', amountPaid: 0 },

  // P-100016 (CO, COP) - finished exec 98M+75M=173M
  { invoiceNumber: 'INV-10160001', ukId: 'P-100016', issueDate: '2025-02-05', dueDate: '2025-03-07', value: 98000000, status: 'paid', amountPaid: 98000000 },
  { invoiceNumber: 'INV-10160002', ukId: 'P-100016', issueDate: '2025-03-05', dueDate: '2025-04-04', value: 75000000, status: 'partially_paid', amountPaid: 40000000 },

  // P-100020 (CR, CRC) - finished exec 11.5M+9.2M=20.7M
  { invoiceNumber: 'INV-10200001', ukId: 'P-100020', issueDate: '2025-03-05', dueDate: '2025-04-04', value: 11500000, status: 'paid', amountPaid: 11500000 },
  { invoiceNumber: 'INV-10200002', ukId: 'P-100020', issueDate: '2025-04-01', dueDate: '2025-05-01', value: 9200000, status: 'unpaid', amountPaid: 0 },

  // P-100025 (EC, USD) - finished exec 34.2k+26.5k=60.7k
  { invoiceNumber: 'INV-10250001', ukId: 'P-100025', issueDate: '2025-02-10', dueDate: '2025-03-12', value: 34200, status: 'paid', amountPaid: 34200 },
  { invoiceNumber: 'INV-10250002', ukId: 'P-100025', issueDate: '2025-03-05', dueDate: '2025-04-04', value: 26500, status: 'paid', amountPaid: 26500 },

  // P-100029 (MX, MXN) - finished exec 372k+285k=657k
  { invoiceNumber: 'INV-10290001', ukId: 'P-100029', issueDate: '2025-03-05', dueDate: '2025-04-04', value: 372000, status: 'paid', amountPaid: 372000 },
  { invoiceNumber: 'INV-10290002', ukId: 'P-100029', issueDate: '2026-02-05', dueDate: '2026-06-01', value: 285000, status: 'unpaid', amountPaid: 0 },

  // P-100030 (MX, MXN) - finished exec 275k+210k=485k
  { invoiceNumber: 'INV-10300001', ukId: 'P-100030', issueDate: '2025-02-05', dueDate: '2025-03-07', value: 275000, status: 'paid', amountPaid: 275000 },
  { invoiceNumber: 'INV-10300002', ukId: 'P-100030', issueDate: '2025-03-05', dueDate: '2025-04-04', value: 210000, status: 'partially_paid', amountPaid: 80000 },
  // credit note for partial reversal
  { invoiceNumber: 'INV-10300003', ukId: 'P-100030', issueDate: '2025-03-15', dueDate: '2025-04-14', value: 30000, status: 'anulled', amountPaid: 0 },

  // P-100034 (PE, PEN) - finished exec 88k+70.5k=158.5k
  { invoiceNumber: 'INV-10340001', ukId: 'P-100034', issueDate: '2025-03-05', dueDate: '2025-04-04', value: 88000, status: 'paid', amountPaid: 88000 },
  { invoiceNumber: 'INV-10340002', ukId: 'P-100034', issueDate: '2025-04-01', dueDate: '2025-05-01', value: 70500, status: 'unpaid', amountPaid: 0 },

  // P-100038 (UY, UYU) - finished exec 315k+245k=560k
  { invoiceNumber: 'INV-10380001', ukId: 'P-100038', issueDate: '2025-02-05', dueDate: '2025-03-07', value: 315000, status: 'paid', amountPaid: 315000 },
  { invoiceNumber: 'INV-10380002', ukId: 'P-100038', issueDate: '2025-03-05', dueDate: '2025-04-04', value: 245000, status: 'partially_paid', amountPaid: 120000 },

  // As of 2026-03-15:
  // OVERDUE (unpaid/partially_paid with past dueDate):
  //   INV-10020002, INV-10070002, INV-10120002, INV-10140001,
  //   INV-10160002, INV-10200002, INV-10300002, INV-10340002, INV-10380002
  // OPEN BUT NOT OVERDUE (future dueDate -> openReceivables but NOT overdueAmount):
  //   INV-10140002 (due 2026-05-20), INV-10290002 (due 2026-06-01)
  // UNINVOICED EXECUTION > 0:
  //   P-100007 executed 525k BRL but only invoiced 445k BRL (80k BRL gap)
]
