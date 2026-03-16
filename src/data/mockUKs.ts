import type { UniqueKey } from '../types'

export const mockUKs: UniqueKey[] = [
  // ARGENTINA (ARS) - 5 UKs
  { id: 'P-100001', companyToExecute: 'Coca-Cola', companyToBill: 'Mediacom', budget: 1500000, currency: 'ARS', approvalDate: '2025-03-10', status: 'approved', country: 'AR' },
  { id: 'P-100002', companyToExecute: 'Nike', companyToBill: 'Publicis', budget: 800000, currency: 'ARS', approvalDate: '2025-02-15', status: 'closed', country: 'AR' },
  { id: 'P-100003', companyToExecute: 'Unilever', companyToBill: 'Unilever', budget: 600000, currency: 'ARS', approvalDate: '2025-01-20', status: 'pending_approval', country: 'AR' },
  { id: 'P-100004', companyToExecute: 'Samsung', companyToBill: 'GroupM', budget: 2000000, currency: 'ARS', approvalDate: '2025-04-01', status: 'approved', country: 'AR' },
  { id: 'P-100005', companyToExecute: 'PepsiCo', companyToBill: 'PepsiCo', budget: 400000, currency: 'ARS', approvalDate: '2024-12-05', status: 'rejected', country: 'AR' },

  // BRAZIL (BRL) - 5 UKs
  { id: 'P-100006', companyToExecute: 'Natura', companyToBill: 'Natura', budget: 500000, currency: 'BRL', approvalDate: '2025-03-20', status: 'approved', country: 'BR' },
  { id: 'P-100007', companyToExecute: 'Heineken', companyToBill: 'MullenLowe', budget: 750000, currency: 'BRL', approvalDate: '2025-01-10', status: 'closed', country: 'BR' },
  { id: 'P-100008', companyToExecute: 'P&G', companyToBill: 'Saatchi & Saatchi', budget: 1200000, currency: 'BRL', approvalDate: '2025-02-28', status: 'approved', country: 'BR' },
  { id: 'P-100009', companyToExecute: 'AB InBev', companyToBill: 'DDB', budget: 900000, currency: 'BRL', approvalDate: '2025-04-15', status: 'pending_approval', country: 'BR' },
  { id: 'P-100010', companyToExecute: 'Nestlé', companyToBill: 'McCann', budget: 350000, currency: 'BRL', approvalDate: '2024-11-30', status: 'draft', country: 'BR' },

  // CHILE (CLP) - 4 UKs
  { id: 'P-100011', companyToExecute: 'Mastercard', companyToBill: 'Mastercard', budget: 80000000, currency: 'CLP', approvalDate: '2025-03-05', status: 'approved', country: 'CL' },
  { id: 'P-100012', companyToExecute: 'L\'Oréal', companyToBill: 'Havas', budget: 45000000, currency: 'CLP', approvalDate: '2025-01-25', status: 'closed', country: 'CL' },
  { id: 'P-100013', companyToExecute: 'Telefónica', companyToBill: 'Telefónica', budget: 120000000, currency: 'CLP', approvalDate: '2025-02-10', status: 'draft', country: 'CL' },
  { id: 'P-100014', companyToExecute: 'McDonald\'s', companyToBill: 'OMD', budget: 60000000, currency: 'CLP', approvalDate: '2025-04-20', status: 'closed', country: 'CL' },

  // COLOMBIA (COP) - 5 UKs
  { id: 'P-100015', companyToExecute: 'Coca-Cola', companyToBill: 'Dentsu', budget: 400000000, currency: 'COP', approvalDate: '2025-03-15', status: 'approved', country: 'CO' },
  { id: 'P-100016', companyToExecute: 'Visa', companyToBill: 'Visa', budget: 250000000, currency: 'COP', approvalDate: '2025-02-05', status: 'closed', country: 'CO' },
  { id: 'P-100017', companyToExecute: 'Unilever', companyToBill: 'Mindshare', budget: 180000000, currency: 'COP', approvalDate: '2025-01-15', status: 'pending_approval', country: 'CO' },
  { id: 'P-100018', companyToExecute: 'Nike', companyToBill: 'Wieden+Kennedy', budget: 320000000, currency: 'COP', approvalDate: '2025-04-10', status: 'rejected', country: 'CO' },
  { id: 'P-100019', companyToExecute: 'PepsiCo', companyToBill: 'OMD', budget: 150000000, currency: 'COP', approvalDate: '2024-12-20', status: 'approved', country: 'CO' },

  // COSTA RICA (CRC) - 4 UKs
  { id: 'P-100020', companyToExecute: 'Samsung', companyToBill: 'Leo Burnett', budget: 30000000, currency: 'CRC', approvalDate: '2025-03-01', status: 'closed', country: 'CR' },
  { id: 'P-100021', companyToExecute: 'Nestlé', companyToBill: 'JWT', budget: 18000000, currency: 'CRC', approvalDate: '2025-02-20', status: 'approved', country: 'CR' },
  { id: 'P-100022', companyToExecute: 'Heineken', companyToBill: 'BBDO', budget: 22000000, currency: 'CRC', approvalDate: '2025-04-05', status: 'pending_approval', country: 'CR' },
  { id: 'P-100023', companyToExecute: 'Mastercard', companyToBill: 'Mastercard', budget: 50000000, currency: 'CRC', approvalDate: '2025-01-30', status: 'draft', country: 'CR' },

  // ECUADOR (USD) - 4 UKs
  { id: 'P-100024', companyToExecute: 'P&G', companyToBill: 'Grey', budget: 120000, currency: 'USD', approvalDate: '2025-03-10', status: 'approved', country: 'EC' },
  { id: 'P-100025', companyToExecute: 'AB InBev', companyToBill: 'McCann', budget: 85000, currency: 'USD', approvalDate: '2025-01-05', status: 'closed', country: 'EC' },
  { id: 'P-100026', companyToExecute: 'L\'Oréal', companyToBill: 'Havas', budget: 65000, currency: 'USD', approvalDate: '2025-02-15', status: 'rejected', country: 'EC' },
  { id: 'P-100027', companyToExecute: 'Telefónica', companyToBill: 'Telefónica', budget: 200000, currency: 'USD', approvalDate: '2025-04-01', status: 'approved', country: 'EC' },

  // MEXICO (MXN) - 5 UKs
  { id: 'P-100028', companyToExecute: 'Coca-Cola', companyToBill: 'Publicis', budget: 1800000, currency: 'MXN', approvalDate: '2025-03-20', status: 'approved', country: 'MX' },
  { id: 'P-100029', companyToExecute: 'Visa', companyToBill: 'Carat', budget: 950000, currency: 'MXN', approvalDate: '2025-02-10', status: 'closed', country: 'MX' },
  { id: 'P-100030', companyToExecute: 'McDonald\'s', companyToBill: 'DDB', budget: 650000, currency: 'MXN', approvalDate: '2025-01-20', status: 'closed', country: 'MX' },
  { id: 'P-100031', companyToExecute: 'Samsung', companyToBill: 'GroupM', budget: 2200000, currency: 'MXN', approvalDate: '2025-04-15', status: 'pending_approval', country: 'MX' },
  { id: 'P-100032', companyToExecute: 'Natura', companyToBill: 'Natura', budget: 400000, currency: 'MXN', approvalDate: '2024-12-10', status: 'draft', country: 'MX' },

  // PERU (PEN) - 4 UKs
  { id: 'P-100033', companyToExecute: 'Nestlé', companyToBill: 'Mediacom', budget: 350000, currency: 'PEN', approvalDate: '2025-03-05', status: 'approved', country: 'PE' },
  { id: 'P-100034', companyToExecute: 'Heineken', companyToBill: 'JWT', budget: 220000, currency: 'PEN', approvalDate: '2025-01-15', status: 'closed', country: 'PE' },
  { id: 'P-100035', companyToExecute: 'P&G', companyToBill: 'Grey', budget: 480000, currency: 'PEN', approvalDate: '2025-02-25', status: 'approved', country: 'PE' },
  { id: 'P-100036', companyToExecute: 'L\'Oréal', companyToBill: 'Havas', budget: 150000, currency: 'PEN', approvalDate: '2025-04-10', status: 'rejected', country: 'PE' },

  // URUGUAY (UYU) - 4 UKs
  { id: 'P-100037', companyToExecute: 'AB InBev', companyToBill: 'BBDO', budget: 1200000, currency: 'UYU', approvalDate: '2025-03-15', status: 'approved', country: 'UY' },
  { id: 'P-100038', companyToExecute: 'Mastercard', companyToBill: 'Mastercard', budget: 800000, currency: 'UYU', approvalDate: '2025-01-10', status: 'closed', country: 'UY' },
  { id: 'P-100039', companyToExecute: 'Coca-Cola', companyToBill: 'McCann', budget: 600000, currency: 'UYU', approvalDate: '2025-02-20', status: 'pending_approval', country: 'UY' },
  { id: 'P-100040', companyToExecute: 'Nike', companyToBill: 'Wieden+Kennedy', budget: 450000, currency: 'UYU', approvalDate: '2025-04-05', status: 'draft', country: 'UY' },
]
