import type { ExecutionSupport } from '../types'

// Only approved and closed UKs have execution supports
// approved UKs: P-100001, P-100004, P-100006, P-100008, P-100011, P-100015, P-100019, P-100021, P-100024, P-100027, P-100028, P-100033, P-100035, P-100037
// closed UKs: P-100002, P-100007, P-100012, P-100014, P-100016, P-100020, P-100025, P-100029, P-100030, P-100034, P-100038

export const mockSupports: ExecutionSupport[] = [
  // P-100001 (approved, AR, ARS 1,500,000)
  { id: 'E-1001', ukId: 'P-100001', productType: 'sponsored_products', status: 'active', startDate: '2025-03-15', endDate: '2025-06-15', requestedValue: 500000, executedValue: 210000 },
  { id: 'E-1002', ukId: 'P-100001', productType: 'sponsored_banners', status: 'active', startDate: '2025-04-01', endDate: '2025-07-01', requestedValue: 400000, executedValue: 95000 },
  { id: 'E-1003', ukId: 'P-100001', productType: 'data_insights', status: 'requested', startDate: '2025-06-01', endDate: '2025-09-01', requestedValue: 300000, executedValue: 0 },

  // P-100004 (approved, AR, ARS 2,000,000)
  { id: 'E-1004', ukId: 'P-100004', productType: 'sponsored_products', status: 'active', startDate: '2025-04-10', endDate: '2025-07-10', requestedValue: 700000, executedValue: 320000 },
  { id: 'E-1005', ukId: 'P-100004', productType: 'sponsored_media', status: 'requested', startDate: '2025-07-01', endDate: '2025-10-01', requestedValue: 600000, executedValue: 0 },

  // P-100002 (closed, AR, ARS 800,000)
  { id: 'E-1006', ukId: 'P-100002', productType: 'sponsored_banners', status: 'finished', startDate: '2025-01-10', endDate: '2025-03-10', requestedValue: 350000, executedValue: 340000 },
  { id: 'E-1007', ukId: 'P-100002', productType: 'discounts', status: 'finished', startDate: '2025-01-10', endDate: '2025-03-10', requestedValue: 200000, executedValue: 185000 },
  { id: 'E-1008', ukId: 'P-100002', productType: 'sponsored_products', status: 'expired', startDate: '2025-02-01', endDate: '2025-02-28', requestedValue: 100000, executedValue: 0 },

  // P-100006 (approved, BR, BRL 500,000)
  { id: 'E-1009', ukId: 'P-100006', productType: 'sponsored_products', status: 'active', startDate: '2025-04-01', endDate: '2025-06-30', requestedValue: 180000, executedValue: 75000 },
  { id: 'E-1010', ukId: 'P-100006', productType: 'sponsored_banners', status: 'active', startDate: '2025-04-01', endDate: '2025-06-30', requestedValue: 120000, executedValue: 45000 },

  // P-100007 (closed, BR, BRL 750,000)
  { id: 'E-1011', ukId: 'P-100007', productType: 'sponsored_products', status: 'finished', startDate: '2024-12-01', endDate: '2025-02-28', requestedValue: 300000, executedValue: 295000 },
  { id: 'E-1012', ukId: 'P-100007', productType: 'offline', status: 'finished', startDate: '2025-01-01', endDate: '2025-03-31', requestedValue: 250000, executedValue: 230000 },
  { id: 'E-1013', ukId: 'P-100007', productType: 'data_insights', status: 'canceled', startDate: '2025-02-01', endDate: '2025-04-30', requestedValue: 100000, executedValue: 0 },

  // P-100008 (approved, BR, BRL 1,200,000)
  { id: 'E-1014', ukId: 'P-100008', productType: 'sponsored_products', status: 'active', startDate: '2025-03-01', endDate: '2025-06-30', requestedValue: 400000, executedValue: 185000 },
  { id: 'E-1015', ukId: 'P-100008', productType: 'sponsored_media', status: 'active', startDate: '2025-03-15', endDate: '2025-07-15', requestedValue: 300000, executedValue: 120000 },
  { id: 'E-1016', ukId: 'P-100008', productType: 'sponsored_banners', status: 'requested', startDate: '2025-07-01', endDate: '2025-09-30', requestedValue: 250000, executedValue: 0 },

  // P-100011 (approved, CL, CLP 80,000,000)
  { id: 'E-1017', ukId: 'P-100011', productType: 'sponsored_products', status: 'active', startDate: '2025-03-10', endDate: '2025-06-10', requestedValue: 25000000, executedValue: 11000000 },
  { id: 'E-1018', ukId: 'P-100011', productType: 'discounts', status: 'requested', startDate: '2025-06-01', endDate: '2025-09-01', requestedValue: 20000000, executedValue: 0 },

  // P-100012 (closed, CL, CLP 45,000,000)
  { id: 'E-1019', ukId: 'P-100012', productType: 'sponsored_banners', status: 'finished', startDate: '2024-11-01', endDate: '2025-01-31', requestedValue: 18000000, executedValue: 17500000 },
  { id: 'E-1020', ukId: 'P-100012', productType: 'sponsored_products', status: 'finished', startDate: '2024-12-01', endDate: '2025-02-28', requestedValue: 15000000, executedValue: 14200000 },
  { id: 'E-1021', ukId: 'P-100012', productType: 'data_insights', status: 'expired', startDate: '2025-01-15', endDate: '2025-03-15', requestedValue: 5000000, executedValue: 0 },

  // P-100014 (closed, CL, CLP 60,000,000)
  { id: 'E-1022', ukId: 'P-100014', productType: 'sponsored_products', status: 'finished', startDate: '2025-01-01', endDate: '2025-03-31', requestedValue: 25000000, executedValue: 24500000 },
  { id: 'E-1023', ukId: 'P-100014', productType: 'offline', status: 'finished', startDate: '2025-01-15', endDate: '2025-04-15', requestedValue: 20000000, executedValue: 19000000 },

  // P-100015 (approved, CO, COP 400,000,000)
  { id: 'E-1024', ukId: 'P-100015', productType: 'sponsored_products', status: 'active', startDate: '2025-03-20', endDate: '2025-07-20', requestedValue: 120000000, executedValue: 52000000 },
  { id: 'E-1025', ukId: 'P-100015', productType: 'sponsored_banners', status: 'active', startDate: '2025-04-01', endDate: '2025-08-01', requestedValue: 100000000, executedValue: 38000000 },
  { id: 'E-1026', ukId: 'P-100015', productType: 'discounts', status: 'requested', startDate: '2025-07-15', endDate: '2025-10-15', requestedValue: 80000000, executedValue: 0 },

  // P-100016 (closed, CO, COP 250,000,000)
  { id: 'E-1027', ukId: 'P-100016', productType: 'sponsored_products', status: 'finished', startDate: '2024-10-01', endDate: '2025-01-31', requestedValue: 100000000, executedValue: 98000000 },
  { id: 'E-1028', ukId: 'P-100016', productType: 'sponsored_media', status: 'finished', startDate: '2024-11-01', endDate: '2025-02-28', requestedValue: 80000000, executedValue: 75000000 },
  { id: 'E-1029', ukId: 'P-100016', productType: 'data_insights', status: 'canceled', startDate: '2025-01-01', endDate: '2025-03-31', requestedValue: 30000000, executedValue: 0 },

  // P-100019 (approved, CO, COP 150,000,000)
  { id: 'E-1030', ukId: 'P-100019', productType: 'sponsored_banners', status: 'active', startDate: '2025-02-01', endDate: '2025-05-31', requestedValue: 60000000, executedValue: 45000000 },
  { id: 'E-1031', ukId: 'P-100019', productType: 'sponsored_products', status: 'active', startDate: '2025-03-01', endDate: '2025-06-30', requestedValue: 50000000, executedValue: 28000000 },

  // P-100020 (closed, CR, CRC 30,000,000)
  { id: 'E-1032', ukId: 'P-100020', productType: 'sponsored_products', status: 'finished', startDate: '2024-12-01', endDate: '2025-02-28', requestedValue: 12000000, executedValue: 11500000 },
  { id: 'E-1033', ukId: 'P-100020', productType: 'sponsored_banners', status: 'finished', startDate: '2025-01-01', endDate: '2025-03-31', requestedValue: 10000000, executedValue: 9200000 },
  { id: 'E-1034', ukId: 'P-100020', productType: 'offline', status: 'expired', startDate: '2025-02-01', endDate: '2025-03-31', requestedValue: 5000000, executedValue: 0 },

  // P-100021 (approved, CR, CRC 18,000,000)
  { id: 'E-1035', ukId: 'P-100021', productType: 'sponsored_products', status: 'active', startDate: '2025-03-01', endDate: '2025-06-01', requestedValue: 7000000, executedValue: 3100000 },
  { id: 'E-1036', ukId: 'P-100021', productType: 'discounts', status: 'requested', startDate: '2025-06-01', endDate: '2025-09-01', requestedValue: 5000000, executedValue: 0 },

  // P-100024 (approved, EC, USD 120,000)
  { id: 'E-1037', ukId: 'P-100024', productType: 'sponsored_products', status: 'active', startDate: '2025-03-15', endDate: '2025-06-15', requestedValue: 40000, executedValue: 17500 },
  { id: 'E-1038', ukId: 'P-100024', productType: 'sponsored_banners', status: 'active', startDate: '2025-04-01', endDate: '2025-07-01', requestedValue: 35000, executedValue: 12000 },
  { id: 'E-1039', ukId: 'P-100024', productType: 'data_insights', status: 'requested', startDate: '2025-07-01', endDate: '2025-09-30', requestedValue: 25000, executedValue: 0 },

  // P-100025 (closed, EC, USD 85,000)
  { id: 'E-1040', ukId: 'P-100025', productType: 'sponsored_products', status: 'finished', startDate: '2024-11-01', endDate: '2025-01-31', requestedValue: 35000, executedValue: 34200 },
  { id: 'E-1041', ukId: 'P-100025', productType: 'sponsored_banners', status: 'finished', startDate: '2024-12-01', endDate: '2025-02-28', requestedValue: 28000, executedValue: 26500 },
  { id: 'E-1042', ukId: 'P-100025', productType: 'offline', status: 'canceled', startDate: '2025-01-01', endDate: '2025-03-31', requestedValue: 15000, executedValue: 0 },

  // P-100027 (approved, EC, USD 200,000)
  { id: 'E-1043', ukId: 'P-100027', productType: 'sponsored_products', status: 'active', startDate: '2025-04-05', endDate: '2025-08-05', requestedValue: 70000, executedValue: 22000 },
  { id: 'E-1044', ukId: 'P-100027', productType: 'sponsored_media', status: 'requested', startDate: '2025-07-01', endDate: '2025-10-31', requestedValue: 60000, executedValue: 0 },

  // P-100028 (approved, MX, MXN 1,800,000)
  { id: 'E-1045', ukId: 'P-100028', productType: 'sponsored_products', status: 'active', startDate: '2025-03-25', endDate: '2025-07-25', requestedValue: 600000, executedValue: 248000 },
  { id: 'E-1046', ukId: 'P-100028', productType: 'sponsored_banners', status: 'active', startDate: '2025-04-01', endDate: '2025-08-01', requestedValue: 450000, executedValue: 155000 },
  { id: 'E-1047', ukId: 'P-100028', productType: 'discounts', status: 'requested', startDate: '2025-07-15', endDate: '2025-10-15', requestedValue: 350000, executedValue: 0 },

  // P-100029 (closed, MX, MXN 950,000)
  { id: 'E-1048', ukId: 'P-100029', productType: 'sponsored_products', status: 'finished', startDate: '2024-12-01', endDate: '2025-02-28', requestedValue: 380000, executedValue: 372000 },
  { id: 'E-1049', ukId: 'P-100029', productType: 'sponsored_banners', status: 'finished', startDate: '2025-01-01', endDate: '2025-03-31', requestedValue: 300000, executedValue: 285000 },
  { id: 'E-1050', ukId: 'P-100029', productType: 'data_insights', status: 'expired', startDate: '2025-02-01', endDate: '2025-04-30', requestedValue: 150000, executedValue: 0 },

  // P-100030 (closed, MX, MXN 650,000)
  { id: 'E-1051', ukId: 'P-100030', productType: 'sponsored_products', status: 'finished', startDate: '2024-11-15', endDate: '2025-01-31', requestedValue: 280000, executedValue: 275000 },
  { id: 'E-1052', ukId: 'P-100030', productType: 'offline', status: 'finished', startDate: '2024-12-01', endDate: '2025-02-28', requestedValue: 220000, executedValue: 210000 },

  // P-100033 (approved, PE, PEN 350,000)
  { id: 'E-1053', ukId: 'P-100033', productType: 'sponsored_products', status: 'active', startDate: '2025-03-10', endDate: '2025-06-10', requestedValue: 120000, executedValue: 51000 },
  { id: 'E-1054', ukId: 'P-100033', productType: 'sponsored_banners', status: 'requested', startDate: '2025-06-01', endDate: '2025-09-01', requestedValue: 100000, executedValue: 0 },

  // P-100034 (closed, PE, PEN 220,000)
  { id: 'E-1055', ukId: 'P-100034', productType: 'sponsored_products', status: 'finished', startDate: '2024-12-01', endDate: '2025-02-28', requestedValue: 90000, executedValue: 88000 },
  { id: 'E-1056', ukId: 'P-100034', productType: 'sponsored_banners', status: 'finished', startDate: '2025-01-01', endDate: '2025-03-31', requestedValue: 75000, executedValue: 70500 },
  { id: 'E-1057', ukId: 'P-100034', productType: 'discounts', status: 'canceled', startDate: '2025-02-01', endDate: '2025-04-30', requestedValue: 30000, executedValue: 0 },

  // P-100035 (approved, PE, PEN 480,000)
  { id: 'E-1058', ukId: 'P-100035', productType: 'sponsored_products', status: 'active', startDate: '2025-03-01', endDate: '2025-06-30', requestedValue: 160000, executedValue: 72000 },
  { id: 'E-1059', ukId: 'P-100035', productType: 'sponsored_media', status: 'active', startDate: '2025-03-15', endDate: '2025-07-15', requestedValue: 130000, executedValue: 48000 },
  { id: 'E-1060', ukId: 'P-100035', productType: 'offline', status: 'requested', startDate: '2025-07-01', endDate: '2025-09-30', requestedValue: 100000, executedValue: 0 },

  // P-100037 (approved, UY, UYU 1,200,000)
  { id: 'E-1061', ukId: 'P-100037', productType: 'sponsored_products', status: 'active', startDate: '2025-03-20', endDate: '2025-07-20', requestedValue: 420000, executedValue: 168000 },
  { id: 'E-1062', ukId: 'P-100037', productType: 'sponsored_banners', status: 'active', startDate: '2025-04-01', endDate: '2025-08-01', requestedValue: 320000, executedValue: 105000 },
  { id: 'E-1063', ukId: 'P-100037', productType: 'discounts', status: 'requested', startDate: '2025-07-01', endDate: '2025-10-01', requestedValue: 200000, executedValue: 0 },

  // P-100038 (closed, UY, UYU 800,000)
  { id: 'E-1064', ukId: 'P-100038', productType: 'sponsored_products', status: 'finished', startDate: '2024-11-01', endDate: '2025-01-31', requestedValue: 320000, executedValue: 315000 },
  { id: 'E-1065', ukId: 'P-100038', productType: 'sponsored_banners', status: 'finished', startDate: '2024-12-01', endDate: '2025-02-28', requestedValue: 260000, executedValue: 245000 },
  { id: 'E-1066', ukId: 'P-100038', productType: 'data_insights', status: 'expired', startDate: '2025-01-01', endDate: '2025-03-31', requestedValue: 80000, executedValue: 0 },
]
