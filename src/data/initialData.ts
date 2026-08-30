import { InventoryItem, Vendor, VendorBill, GoodsIssueNote, DemandRequisition, TransactionRecord } from '../types';

export const INITIAL_VENDORS: Vendor[] = [
  { id: 'v-1', code: '0401010220', name: '(ARRI ENTERPRISE)ITALIANO', phone: '+92 300 1234567', category: 'Dairy & Cheese', address: 'Plot 42, Wholesale Market' },
  { id: 'v-2', code: '0401010205', name: '3 STAR WATER', phone: '+92 321 9876543', category: 'Beverage & Water', address: 'Industrial Area Phase 2' },
  { id: 'v-3', code: '0401010009', name: 'A&H CATERING SUPPLIES', phone: '+92 333 4567890', category: 'General Food Stuff', address: 'Sector 5, Grain Market' },
  { id: 'v-4', code: '0401010001', name: 'A.R TRADERS (MEZAN OIL)', phone: '+92 301 2345678', category: 'Edible Oils & Fats', address: 'Main Oil Hub' },
  { id: 'v-5', code: '0401010203', name: 'AA MARKETING (PACKAGING)', phone: '+92 312 3456789', category: 'Printing & Packaging', address: 'Paper Market, City Center' },
  { id: 'v-6', code: '0401010048', name: 'ABDUL WAHID SEA FOOD', phone: '+92 345 6789012', category: 'Fresh Seafood & Fish', address: 'Fisheries Harbor Stall 18' },
  { id: 'v-7', code: '0401010012', name: 'AJMERI CHICKEN SUPPLIERS', phone: '+92 300 7654321', category: 'Poultry & Meat', address: 'Poultry Wholesale Block B' },
  { id: 'v-8', code: '0401010043', name: 'AL ZUHA PACKAGES PVT', phone: '+92 322 8765432', category: 'Printing & Packaging', address: 'Industrial Zone East' },
  { id: 'v-9', code: '0401010017', name: 'AL-MADINA CHEMICALS & CLEANING', phone: '+92 315 4321987', category: 'Hygiene & Cleaning', address: 'Chemical Market Plaza' },
  { id: 'v-10', code: '0401010019', name: 'AL-NOOR RICE TRADERS', phone: '+92 304 9988776', category: 'Grains & Basmati Rice', address: 'Rice Mills Zone 3' },
  { id: 'v-11', code: '0401010020', name: 'AL-QADEER CORP (UNILEVER)', phone: '+92 300 1122334', category: 'Spices & Condiments', address: 'FMCG Depot, Ring Road' },
  { id: 'v-12', code: '0401010191', name: 'ALI BUTTER & DAIRY', phone: '+92 321 5566778', category: 'Dairy & Frozen Foods', address: 'Cold Chain Logistics Park' }
];

export const INITIAL_ITEMS: InventoryItem[] = [
  {
    id: 'item-1',
    code: '0501010879',
    description: '(CHILLEEZ) BEEF BOTI - FOOD STUFF',
    materialType: 'MEAT & MARINADES',
    materialGroup: 'FOOD',
    unit: 'KG',
    quantity: 145,
    minQuantity: 50,
    unitPrice: 1850,
    location: 'Deep Freezer 1',
    lastUpdated: '2026-08-28'
  },
  {
    id: 'item-2',
    code: '0501010881',
    description: '(CHILLEEZ) MALAI BOTI - FOOD STUFF',
    materialType: 'MEAT & MARINADES',
    materialGroup: 'FOOD',
    unit: 'KG',
    quantity: 92,
    minQuantity: 40,
    unitPrice: 1650,
    location: 'Deep Freezer 1',
    lastUpdated: '2026-08-29'
  },
  {
    id: 'item-3',
    code: '0501010882',
    description: '(CHILLEEZ) MALAI KABAAB - FOOD STUFF',
    materialType: 'MEAT & MARINADES',
    materialGroup: 'FOOD',
    unit: 'KG',
    quantity: 34,
    minQuantity: 35,
    unitPrice: 1450,
    location: 'Deep Freezer 2',
    lastUpdated: '2026-08-27'
  },
  {
    id: 'item-4',
    code: '0501010878',
    description: '(CHILLEEZ) MUGLAI BOTI - FOOD STUFF',
    materialType: 'MEAT & MARINADES',
    materialGroup: 'FOOD',
    unit: 'KG',
    quantity: 68,
    minQuantity: 30,
    unitPrice: 1750,
    location: 'Deep Freezer 1',
    lastUpdated: '2026-08-29'
  },
  {
    id: 'item-5',
    code: '0501010821',
    description: '1000ML MARS CONTAINER - PRINTING & PACKAGING',
    materialType: 'PRINTING & PACKAGING',
    materialGroup: 'NON-FOOD',
    unit: 'PCS',
    quantity: 1250,
    minQuantity: 500,
    unitPrice: 28,
    location: 'Dry Store R-04',
    lastUpdated: '2026-08-25'
  },
  {
    id: 'item-6',
    code: '0501010858',
    description: '150ML CLUB BOX - PRINTING & PACKAGING',
    materialType: 'PRINTING & PACKAGING',
    materialGroup: 'NON-FOOD',
    unit: 'BOX',
    quantity: 45,
    minQuantity: 20,
    unitPrice: 380,
    location: 'Dry Store R-04',
    lastUpdated: '2026-08-26'
  },
  {
    id: 'item-7',
    code: '0501010857',
    description: '4 PORTION CLUB BOX - PRINTING & PACKAGING',
    materialType: 'PRINTING & PACKAGING',
    materialGroup: 'NON-FOOD',
    unit: 'BOX',
    quantity: 18,
    minQuantity: 25,
    unitPrice: 650,
    location: 'Dry Store R-05',
    lastUpdated: '2026-08-28'
  },
  {
    id: 'item-8',
    code: '0501010522',
    description: '5 - FRESH MUTTON / MEAT CARCASS',
    materialType: 'MEAT',
    materialGroup: 'FOOD',
    unit: 'KG',
    quantity: 180,
    minQuantity: 80,
    unitPrice: 2200,
    location: 'Meat Chiller A',
    lastUpdated: '2026-08-30'
  },
  {
    id: 'item-9',
    code: '0501010491',
    description: 'SPECIAL BIRYANI MASALA 52 - SPICY ITEMS',
    materialType: 'SPICY ITEMS',
    materialGroup: 'FOOD',
    unit: 'PKT',
    quantity: 75,
    minQuantity: 30,
    unitPrice: 420,
    location: 'Spice Vault B-1',
    lastUpdated: '2026-08-24'
  },
  {
    id: 'item-10',
    code: '0501010496',
    description: 'PREMIUM KAJU / CASHEW - DRY FRUITS ITEMS',
    materialType: 'DRY FRUITS ITEMS',
    materialGroup: 'FOOD',
    unit: 'KG',
    quantity: 28,
    minQuantity: 15,
    unitPrice: 3100,
    location: 'Dry Store Pantry',
    lastUpdated: '2026-08-20'
  },
  {
    id: 'item-11',
    code: '0501010284',
    description: 'INDUSTRIAL FLOOR DISINFECTANT 23 - CLEANING ITEMS',
    materialType: 'CLEANING ITEMS',
    materialGroup: 'NON-FOOD',
    unit: 'LTR',
    quantity: 60,
    minQuantity: 25,
    unitPrice: 550,
    location: 'Chemical Storage C-1',
    lastUpdated: '2026-08-22'
  },
  {
    id: 'item-12',
    code: '0501010277',
    description: 'SUPER KERNEL BASMATI RICE - FOOD STUFF',
    materialType: 'GRAINS & CEREALS',
    materialGroup: 'FOOD',
    unit: 'KG',
    quantity: 850,
    minQuantity: 300,
    unitPrice: 380,
    location: 'Main Grain Pallets',
    lastUpdated: '2026-08-30'
  },
  {
    id: 'item-13',
    code: '0501010286',
    description: 'PURE COOKING OIL (MEZAN 16LTR CAN)',
    materialType: 'OILS & GHEE',
    materialGroup: 'FOOD',
    unit: 'LTR',
    quantity: 320,
    minQuantity: 100,
    unitPrice: 520,
    location: 'Oil Storage Bay',
    lastUpdated: '2026-08-29'
  },
  {
    id: 'item-14',
    code: '0501010540',
    description: 'PARATHA DOUGH FLOUR NO. 56 - BREAKFAST ITEMS',
    materialType: 'BREAKFAST ITEMS',
    materialGroup: 'FOOD',
    unit: 'PKT',
    quantity: 40,
    minQuantity: 20,
    unitPrice: 290,
    location: 'Bakery Prep Store',
    lastUpdated: '2026-08-28'
  },
  {
    id: 'item-15',
    code: '0501010723',
    description: 'RED CHILLI CRUSHED SAUCE 30 - SPICY ITEMS',
    materialType: 'SPICY ITEMS',
    materialGroup: 'FOOD',
    unit: 'BOTTLE',
    quantity: 12,
    minQuantity: 20,
    unitPrice: 340,
    location: 'Spice Vault B-2',
    lastUpdated: '2026-08-26'
  }
];

export const INITIAL_VENDOR_BILLS: VendorBill[] = [
  {
    id: 'bill-101',
    billNumber: 'INV-2026-0881',
    vendorId: 'v-7',
    vendorName: 'AJMERI CHICKEN SUPPLIERS',
    date: '2026-08-29',
    items: [
      {
        itemId: 'item-8',
        itemCode: '0501010522',
        description: '5 - FRESH MUTTON / MEAT CARCASS',
        quantity: 100,
        unit: 'KG',
        unitPrice: 2200,
        totalPrice: 220000
      }
    ],
    subtotal: 220000,
    tax: 0,
    totalAmount: 220000,
    status: 'Verified',
    notes: 'Received fresh morning delivery at meat bay. Temperature check passed (2.4°C).',
    createdAt: '2026-08-29T08:30:00Z'
  },
  {
    id: 'bill-102',
    billNumber: 'INV-2026-0894',
    vendorId: 'v-10',
    vendorName: 'AL-NOOR RICE TRADERS',
    date: '2026-08-28',
    items: [
      {
        itemId: 'item-12',
        itemCode: '0501010277',
        description: 'SUPER KERNEL BASMATI RICE - FOOD STUFF',
        quantity: 500,
        unit: 'KG',
        unitPrice: 380,
        totalPrice: 190000
      }
    ],
    subtotal: 190000,
    tax: 0,
    totalAmount: 190000,
    status: 'Paid',
    notes: 'Batch #2026-B. Moisture testing approved.',
    createdAt: '2026-08-28T11:15:00Z'
  },
  {
    id: 'bill-103',
    billNumber: 'INV-2026-0902',
    vendorId: 'v-5',
    vendorName: 'AA MARKETING (PACKAGING)',
    date: '2026-08-27',
    items: [
      {
        itemId: 'item-5',
        itemCode: '0501010821',
        description: '1000ML MARS CONTAINER - PRINTING & PACKAGING',
        quantity: 1000,
        unit: 'PCS',
        unitPrice: 28,
        totalPrice: 28000
      },
      {
        itemId: 'item-6',
        itemCode: '0501010858',
        description: '150ML CLUB BOX - PRINTING & PACKAGING',
        quantity: 30,
        unit: 'BOX',
        unitPrice: 380,
        totalPrice: 11400
      }
    ],
    subtotal: 39400,
    tax: 1970,
    totalAmount: 41370,
    status: 'Received',
    notes: 'Packaging delivery for weekend peak delivery prep.',
    createdAt: '2026-08-27T14:40:00Z'
  }
];

export const INITIAL_GOODS_ISSUES: GoodsIssueNote[] = [
  {
    id: 'gin-201',
    ginNumber: 'GIN-2026-0412',
    department: 'Main Kitchen / BBQ Station',
    requestedBy: 'Chef Rashid (Head Chef)',
    issuedBy: 'Storekeeper Asif',
    date: '2026-08-30',
    items: [
      {
        itemId: 'item-1',
        itemCode: '0501010879',
        description: '(CHILLEEZ) BEEF BOTI - FOOD STUFF',
        quantity: 25,
        unit: 'KG',
        unitCost: 1850
      },
      {
        itemId: 'item-2',
        itemCode: '0501010881',
        description: '(CHILLEEZ) MALAI BOTI - FOOD STUFF',
        quantity: 20,
        unit: 'KG',
        unitCost: 1650
      }
    ],
    purpose: 'Daily Production',
    status: 'Completed',
    notes: 'Issued for dinner shift marinade and grill prep.',
    createdAt: '2026-08-30T10:00:00Z',
    totalCost: 79250
  },
  {
    id: 'gin-202',
    ginNumber: 'GIN-2026-0411',
    department: 'Rice & Biryani Section',
    requestedBy: 'Ustadh Tariq',
    issuedBy: 'Storekeeper Asif',
    date: '2026-08-29',
    items: [
      {
        itemId: 'item-12',
        itemCode: '0501010277',
        description: 'SUPER KERNEL BASMATI RICE - FOOD STUFF',
        quantity: 80,
        unit: 'KG',
        unitCost: 380
      },
      {
        itemId: 'item-13',
        itemCode: '0501010286',
        description: 'PURE COOKING OIL (MEZAN 16LTR CAN)',
        quantity: 32,
        unit: 'LTR',
        unitCost: 520
      },
      {
        itemId: 'item-9',
        itemCode: '0501010491',
        description: 'SPECIAL BIRYANI MASALA 52 - SPICY ITEMS',
        quantity: 15,
        unit: 'PKT',
        unitCost: 420
      }
    ],
    purpose: 'Daily Production',
    status: 'Completed',
    notes: 'Biryani batches preparation for catering orders.',
    createdAt: '2026-08-29T09:20:00Z',
    totalCost: 53340
  },
  {
    id: 'gin-203',
    ginNumber: 'GIN-2026-0410',
    department: 'Housekeeping & Stewarding',
    requestedBy: 'Supervisor Kamran',
    issuedBy: 'Storekeeper Asif',
    date: '2026-08-28',
    items: [
      {
        itemId: 'item-11',
        itemCode: '0501010284',
        description: 'INDUSTRIAL FLOOR DISINFECTANT 23 - CLEANING ITEMS',
        quantity: 10,
        unit: 'LTR',
        unitCost: 550
      }
    ],
    purpose: 'General Cleaning',
    status: 'Completed',
    notes: 'Kitchen deep cleaning and floor sanitation run.',
    createdAt: '2026-08-28T16:00:00Z',
    totalCost: 5500
  }
];

export const INITIAL_DEMANDS: DemandRequisition[] = [
  {
    id: 'dem-301',
    demandNumber: 'DEM-2026-015',
    department: 'Bakery & Dessert Section',
    requestedBy: 'Pastry Chef Sarah',
    date: '2026-08-30',
    priority: 'Urgent',
    status: 'Pending',
    items: [
      {
        itemId: 'item-10',
        itemCode: '0501010496',
        description: 'PREMIUM KAJU / CASHEW - DRY FRUITS ITEMS',
        requestedQty: 10,
        unit: 'KG'
      },
      {
        itemId: 'item-14',
        itemCode: '0501010540',
        description: 'PARATHA DOUGH FLOUR NO. 56 - BREAKFAST ITEMS',
        requestedQty: 25,
        unit: 'PKT'
      }
    ],
    notes: 'Special sweet dish & Kunafa preparation for weekend banquet banquet event.',
    createdAt: '2026-08-30T11:45:00Z'
  },
  {
    id: 'dem-302',
    demandNumber: 'DEM-2026-014',
    department: 'Takeaway & Delivery Counter',
    requestedBy: 'Manager Bilal',
    date: '2026-08-30',
    priority: 'Normal',
    status: 'Approved',
    items: [
      {
        itemId: 'item-5',
        itemCode: '0501010821',
        description: '1000ML MARS CONTAINER - PRINTING & PACKAGING',
        requestedQty: 300,
        approvedQty: 300,
        unit: 'PCS'
      },
      {
        itemId: 'item-7',
        itemCode: '0501010857',
        description: '4 PORTION CLUB BOX - PRINTING & PACKAGING',
        requestedQty: 10,
        approvedQty: 10,
        unit: 'BOX'
      }
    ],
    notes: 'Stock needed for rider dispatch stations.',
    createdAt: '2026-08-30T09:10:00Z',
    reviewedBy: 'General Manager Faraz',
    reviewedAt: '2026-08-30T09:40:00Z'
  }
];

export const INITIAL_TRANSACTIONS: TransactionRecord[] = [
  {
    id: 'tx-1',
    type: 'IN',
    referenceType: 'VENDOR_BILL',
    referenceId: 'bill-101',
    referenceNumber: 'INV-2026-0881',
    itemCode: '0501010522',
    itemDescription: '5 - FRESH MUTTON / MEAT CARCASS',
    quantityChange: 100,
    previousQuantity: 80,
    newQuantity: 180,
    unit: 'KG',
    unitPrice: 2200,
    totalValue: 220000,
    performedBy: 'Storekeeper Asif',
    department: 'Receiving Bay',
    timestamp: '2026-08-29T08:30:00Z',
    notes: 'Received fresh vendor delivery'
  },
  {
    id: 'tx-2',
    type: 'OUT',
    referenceType: 'GOODS_ISSUE',
    referenceId: 'gin-201',
    referenceNumber: 'GIN-2026-0412',
    itemCode: '0501010879',
    itemDescription: '(CHILLEEZ) BEEF BOTI - FOOD STUFF',
    quantityChange: -25,
    previousQuantity: 170,
    newQuantity: 145,
    unit: 'KG',
    unitPrice: 1850,
    totalValue: 46250,
    performedBy: 'Storekeeper Asif',
    department: 'Main Kitchen / BBQ Station',
    timestamp: '2026-08-30T10:00:00Z',
    notes: 'Issued for dinner shift marinade'
  },
  {
    id: 'tx-3',
    type: 'OUT',
    referenceType: 'GOODS_ISSUE',
    referenceId: 'gin-201',
    referenceNumber: 'GIN-2026-0412',
    itemCode: '0501010881',
    itemDescription: '(CHILLEEZ) MALAI BOTI - FOOD STUFF',
    quantityChange: -20,
    previousQuantity: 112,
    newQuantity: 92,
    unit: 'KG',
    unitPrice: 1650,
    totalValue: 33000,
    performedBy: 'Storekeeper Asif',
    department: 'Main Kitchen / BBQ Station',
    timestamp: '2026-08-30T10:00:00Z',
    notes: 'Issued for dinner shift marinade'
  }
];

export const DEPARTMENTS = [
  'Main Kitchen / BBQ Station',
  'Rice & Biryani Section',
  'Bakery & Dessert Section',
  'Beverage & Fresh Juice Bar',
  'Takeaway & Delivery Counter',
  'Housekeeping & Stewarding',
  'Dining Hall / Service',
  'Management & Operations'
];

export const MATERIAL_TYPES = [
  'ALL',
  'MEAT & MARINADES',
  'MEAT',
  'GRAINS & CEREALS',
  'OILS & GHEE',
  'SPICY ITEMS',
  'DRY FRUITS ITEMS',
  'BREAKFAST ITEMS',
  'PRINTING & PACKAGING',
  'CLEANING ITEMS'
];
