export type Role = 'Manager' | 'DeptHead' | 'StoreKeeper';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: Role;
  department?: string;
}

export interface InventoryItem {
  id: string;
  code: string;
  description: string;
  materialType: string;
  materialGroup: 'FOOD' | 'NON-FOOD';
  unit: string;
  quantity: number;
  minQuantity: number;
  unitPrice: number;
  location?: string;
  lastUpdated?: string;
}

export interface Vendor {
  id: string;
  code: string;
  name: string;
  phone?: string;
  email?: string;
  address?: string;
  category?: string;
}

export interface VendorBillItem {
  itemId: string;
  itemCode: string;
  description: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  totalPrice: number;
}

export interface VendorBill {
  id: string;
  billNumber: string;
  vendorId: string;
  vendorName: string;
  date: string;
  items: VendorBillItem[];
  subtotal: number;
  tax: number;
  totalAmount: number;
  status: 'Received' | 'Verified' | 'Paid' | 'Pending';
  notes?: string;
  createdAt: string;
  attachmentUrl?: string;
}

export interface GoodsIssueItem {
  itemId: string;
  itemCode: string;
  description: string;
  quantity: number;
  unit: string;
  unitCost: number;
}

export interface GoodsIssueNote {
  id: string;
  ginNumber: string;
  department: string;
  requestedBy: string;
  issuedBy: string;
  date: string;
  items: GoodsIssueItem[];
  purpose: 'Daily Production' | 'Staff Food' | 'Catering Event' | 'Damage / Spoilage' | 'General Cleaning' | 'Other';
  status: 'Completed' | 'Draft' | 'Cancelled';
  notes?: string;
  createdAt: string;
  totalCost: number;
}

export interface DemandItem {
  itemId: string;
  itemCode: string;
  description: string;
  requestedQty: number;
  approvedQty?: number;
  unit: string;
}

export interface DemandRequisition {
  id: string;
  demandNumber: string;
  department: string;
  requestedBy: string;
  date: string;
  priority: 'Normal' | 'Urgent' | 'Critical';
  status: 'Pending' | 'Approved' | 'Partially Fulfilled' | 'Fulfilled' | 'Rejected';
  items: DemandItem[];
  notes?: string;
  createdAt: string;
  reviewedBy?: string;
  reviewedAt?: string;
}

export interface TransactionRecord {
  id: string;
  type: 'IN' | 'OUT' | 'ADJUST' | 'INITIAL';
  referenceType: 'VENDOR_BILL' | 'GOODS_ISSUE' | 'MANUAL_ADJUST' | 'STOCK_INIT';
  referenceId: string;
  referenceNumber: string;
  itemCode: string;
  itemDescription: string;
  quantityChange: number;
  previousQuantity: number;
  newQuantity: number;
  unit: string;
  unitPrice: number;
  totalValue: number;
  performedBy: string;
  department?: string;
  timestamp: string;
  notes?: string;
}

export type ActiveTab = 
  | 'dashboard'
  | 'inventory'
  | 'vendorBills'
  | 'addVendorBill'
  | 'goodsIssue'
  | 'createGoodsIssue'
  | 'demands'
  | 'createDemand'
  | 'ledger'
  | 'reports'
  | 'masterData'
  | 'settings';
