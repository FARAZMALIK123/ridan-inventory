import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  InventoryItem, 
  Vendor, 
  VendorBill, 
  GoodsIssueNote, 
  DemandRequisition, 
  TransactionRecord, 
  UserProfile, 
  Role,
  ActiveTab
} from '../types';
import { 
  INITIAL_ITEMS, 
  INITIAL_VENDORS, 
  INITIAL_VENDOR_BILLS, 
  INITIAL_GOODS_ISSUES, 
  INITIAL_DEMANDS, 
  INITIAL_TRANSACTIONS 
} from '../data/initialData';
import * as XLSX from 'xlsx';

interface InventoryContextType {
  items: InventoryItem[];
  vendors: Vendor[];
  vendorBills: VendorBill[];
  goodsIssues: GoodsIssueNote[];
  demands: DemandRequisition[];
  transactions: TransactionRecord[];
  currentUser: UserProfile;
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  setUserRole: (role: Role) => void;
  
  // Actions
  addItem: (item: Omit<InventoryItem, 'id'>) => void;
  updateItem: (id: string, updates: Partial<InventoryItem>) => void;
  deleteItem: (id: string) => void;
  
  addVendor: (vendor: Omit<Vendor, 'id'>) => void;
  updateVendor: (id: string, updates: Partial<Vendor>) => void;
  deleteVendor: (id: string) => void;
  
  receiveVendorBill: (bill: Omit<VendorBill, 'id' | 'createdAt'>) => string;
  createGoodsIssue: (gin: Omit<GoodsIssueNote, 'id' | 'createdAt' | 'ginNumber'>) => string;
  createDemand: (demand: Omit<DemandRequisition, 'id' | 'createdAt' | 'demandNumber'>) => string;
  updateDemandStatus: (id: string, status: DemandRequisition['status'], approvedItems?: { itemId: string; approvedQty: number }[]) => void;
  fulfillDemandToGIN: (demandId: string) => string | null;
  adjustStock: (itemId: string, newQty: number, reason: string) => void;
  
  exportDataToExcel: (type: 'inventory' | 'bills' | 'gin' | 'ledger') => void;
  resetAllData: () => void;
}

const InventoryContext = createContext<InventoryContextType | undefined>(undefined);

const STORAGE_KEYS = {
  ITEMS: 'ridan_inventory_items',
  VENDORS: 'ridan_inventory_vendors',
  BILLS: 'ridan_inventory_bills',
  ISSUES: 'ridan_inventory_issues',
  DEMANDS: 'ridan_inventory_demands',
  TRANSACTIONS: 'ridan_inventory_transactions',
  USER: 'ridan_inventory_user',
};

export const InventoryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<InventoryItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ITEMS);
    return saved ? JSON.parse(saved) : INITIAL_ITEMS;
  });

  const [vendors, setVendors] = useState<Vendor[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.VENDORS);
    return saved ? JSON.parse(saved) : INITIAL_VENDORS;
  });

  const [vendorBills, setVendorBills] = useState<VendorBill[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.BILLS);
    return saved ? JSON.parse(saved) : INITIAL_VENDOR_BILLS;
  });

  const [goodsIssues, setGoodsIssues] = useState<GoodsIssueNote[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ISSUES);
    return saved ? JSON.parse(saved) : INITIAL_GOODS_ISSUES;
  });

  const [demands, setDemands] = useState<DemandRequisition[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.DEMANDS);
    return saved ? JSON.parse(saved) : INITIAL_DEMANDS;
  });

  const [transactions, setTransactions] = useState<TransactionRecord[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  const [currentUser, setCurrentUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.USER);
    return saved ? JSON.parse(saved) : {
      id: 'usr-1',
      name: 'Faraz Abdullah',
      email: 'frazabdullah76@gmail.com',
      role: 'Manager',
      department: 'Management & Operations'
    };
  });

  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.VENDORS, JSON.stringify(vendors));
  }, [vendors]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.BILLS, JSON.stringify(vendorBills));
  }, [vendorBills]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ISSUES, JSON.stringify(goodsIssues));
  }, [goodsIssues]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.DEMANDS, JSON.stringify(demands));
  }, [demands]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(currentUser));
  }, [currentUser]);

  const setUserRole = (role: Role) => {
    setCurrentUser(prev => ({
      ...prev,
      role,
      department: role === 'DeptHead' ? 'Main Kitchen / BBQ Station' : 'Management & Operations'
    }));
  };

  const addItem = (itemData: Omit<InventoryItem, 'id'>) => {
    const newItem: InventoryItem = {
      ...itemData,
      id: `item-${Date.now()}`,
      lastUpdated: new Date().toISOString().split('T')[0]
    };

    setItems(prev => [newItem, ...prev]);

    // Log initial transaction if quantity > 0
    if (newItem.quantity > 0) {
      const tx: TransactionRecord = {
        id: `tx-${Date.now()}`,
        type: 'INITIAL',
        referenceType: 'STOCK_INIT',
        referenceId: newItem.id,
        referenceNumber: 'INIT-ENTRY',
        itemCode: newItem.code,
        itemDescription: newItem.description,
        quantityChange: newItem.quantity,
        previousQuantity: 0,
        newQuantity: newItem.quantity,
        unit: newItem.unit,
        unitPrice: newItem.unitPrice,
        totalValue: newItem.quantity * newItem.unitPrice,
        performedBy: currentUser.name,
        department: 'Main Store',
        timestamp: new Date().toISOString(),
        notes: 'Initial stock register'
      };
      setTransactions(prev => [tx, ...prev]);
    }
  };

  const updateItem = (id: string, updates: Partial<InventoryItem>) => {
    setItems(prev => prev.map(item => item.id === id ? { ...item, ...updates, lastUpdated: new Date().toISOString().split('T')[0] } : item));
  };

  const deleteItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const addVendor = (vendorData: Omit<Vendor, 'id'>) => {
    const newVendor: Vendor = {
      ...vendorData,
      id: `v-${Date.now()}`
    };
    setVendors(prev => [...prev, newVendor]);
  };

  const updateVendor = (id: string, updates: Partial<Vendor>) => {
    setVendors(prev => prev.map(v => v.id === id ? { ...v, ...updates } : v));
  };

  const deleteVendor = (id: string) => {
    setVendors(prev => prev.filter(v => v.id !== id));
  };

  // Receive Vendor Bill -> increases stock & logs transactions
  const receiveVendorBill = (billData: Omit<VendorBill, 'id' | 'createdAt'>): string => {
    const billId = `bill-${Date.now()}`;
    const newBill: VendorBill = {
      ...billData,
      id: billId,
      createdAt: new Date().toISOString()
    };

    setVendorBills(prev => [newBill, ...prev]);

    // Update stock levels & create transactions
    const newTransactions: TransactionRecord[] = [];
    
    setItems(prevItems => {
      return prevItems.map(item => {
        const receivedItem = billData.items.find(bi => bi.itemId === item.id || bi.itemCode === item.code);
        if (receivedItem) {
          const prevQty = item.quantity;
          const newQty = prevQty + receivedItem.quantity;
          
          newTransactions.push({
            id: `tx-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
            type: 'IN',
            referenceType: 'VENDOR_BILL',
            referenceId: billId,
            referenceNumber: billData.billNumber,
            itemCode: item.code,
            itemDescription: item.description,
            quantityChange: receivedItem.quantity,
            previousQuantity: prevQty,
            newQuantity: newQty,
            unit: item.unit,
            unitPrice: receivedItem.unitPrice,
            totalValue: receivedItem.totalPrice,
            performedBy: currentUser.name,
            department: 'Receiving Store',
            timestamp: new Date().toISOString(),
            notes: `Received from ${billData.vendorName}`
          });

          return {
            ...item,
            quantity: newQty,
            unitPrice: receivedItem.unitPrice || item.unitPrice,
            lastUpdated: new Date().toISOString().split('T')[0]
          };
        }
        return item;
      });
    });

    if (newTransactions.length > 0) {
      setTransactions(prev => [...newTransactions, ...prev]);
    }

    return billId;
  };

  // Goods Issue Note -> decreases stock & logs transactions
  const createGoodsIssue = (ginData: Omit<GoodsIssueNote, 'id' | 'createdAt' | 'ginNumber'>): string => {
    const ginId = `gin-${Date.now()}`;
    const ginNumber = `GIN-${new Date().getFullYear()}-${String(goodsIssues.length + 1).padStart(4, '0')}`;
    
    const newGin: GoodsIssueNote = {
      ...ginData,
      id: ginId,
      ginNumber,
      createdAt: new Date().toISOString()
    };

    setGoodsIssues(prev => [newGin, ...prev]);

    const newTransactions: TransactionRecord[] = [];

    setItems(prevItems => {
      return prevItems.map(item => {
        const issuedItem = ginData.items.find(gi => gi.itemId === item.id || gi.itemCode === item.code);
        if (issuedItem) {
          const prevQty = item.quantity;
          const newQty = Math.max(0, prevQty - issuedItem.quantity);

          newTransactions.push({
            id: `tx-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
            type: 'OUT',
            referenceType: 'GOODS_ISSUE',
            referenceId: ginId,
            referenceNumber: ginNumber,
            itemCode: item.code,
            itemDescription: item.description,
            quantityChange: -issuedItem.quantity,
            previousQuantity: prevQty,
            newQuantity: newQty,
            unit: item.unit,
            unitPrice: issuedItem.unitCost,
            totalValue: issuedItem.quantity * issuedItem.unitCost,
            performedBy: ginData.issuedBy,
            department: ginData.department,
            timestamp: new Date().toISOString(),
            notes: `Issued to ${ginData.department} (${ginData.purpose})`
          });

          return {
            ...item,
            quantity: newQty,
            lastUpdated: new Date().toISOString().split('T')[0]
          };
        }
        return item;
      });
    });

    if (newTransactions.length > 0) {
      setTransactions(prev => [...newTransactions, ...prev]);
    }

    return ginId;
  };

  // Create Demand Requisition
  const createDemand = (demandData: Omit<DemandRequisition, 'id' | 'createdAt' | 'demandNumber'>): string => {
    const demandId = `dem-${Date.now()}`;
    const demandNumber = `DEM-${new Date().getFullYear()}-${String(demands.length + 1).padStart(3, '0')}`;

    const newDemand: DemandRequisition = {
      ...demandData,
      id: demandId,
      demandNumber,
      createdAt: new Date().toISOString()
    };

    setDemands(prev => [newDemand, ...prev]);
    return demandId;
  };

  const updateDemandStatus = (
    id: string, 
    status: DemandRequisition['status'], 
    approvedItems?: { itemId: string; approvedQty: number }[]
  ) => {
    setDemands(prev => prev.map(dem => {
      if (dem.id === id) {
        let updatedItems = dem.items;
        if (approvedItems) {
          updatedItems = dem.items.map(item => {
            const found = approvedItems.find(ai => ai.itemId === item.itemId);
            return found ? { ...item, approvedQty: found.approvedQty } : item;
          });
        }

        return {
          ...dem,
          status,
          items: updatedItems,
          reviewedBy: currentUser.name,
          reviewedAt: new Date().toISOString()
        };
      }
      return dem;
    }));
  };

  const fulfillDemandToGIN = (demandId: string): string | null => {
    const demand = demands.find(d => d.id === demandId);
    if (!demand) return null;

    const ginItems = demand.items.map(di => {
      const currentItem = items.find(i => i.id === di.itemId || i.code === di.itemCode);
      const qty = di.approvedQty !== undefined ? di.approvedQty : di.requestedQty;
      return {
        itemId: di.itemId,
        itemCode: di.itemCode,
        description: di.description,
        quantity: qty,
        unit: di.unit,
        unitCost: currentItem ? currentItem.unitPrice : 0
      };
    });

    const totalCost = ginItems.reduce((sum, item) => sum + (item.quantity * item.unitCost), 0);

    const ginId = createGoodsIssue({
      department: demand.department,
      requestedBy: demand.requestedBy,
      issuedBy: currentUser.name,
      date: new Date().toISOString().split('T')[0],
      items: ginItems,
      purpose: 'Daily Production',
      status: 'Completed',
      notes: `Direct fulfillment of Demand Requisition #${demand.demandNumber}`,
      totalCost
    });

    updateDemandStatus(demandId, 'Fulfilled');
    return ginId;
  };

  const adjustStock = (itemId: string, newQty: number, reason: string) => {
    const item = items.find(i => i.id === itemId);
    if (!item) return;

    const prevQty = item.quantity;
    const diff = newQty - prevQty;

    setItems(prev => prev.map(i => i.id === itemId ? { ...i, quantity: newQty, lastUpdated: new Date().toISOString().split('T')[0] } : i));

    const tx: TransactionRecord = {
      id: `tx-${Date.now()}`,
      type: 'ADJUST',
      referenceType: 'MANUAL_ADJUST',
      referenceId: itemId,
      referenceNumber: 'MANUAL-ADJ',
      itemCode: item.code,
      itemDescription: item.description,
      quantityChange: diff,
      previousQuantity: prevQty,
      newQuantity: newQty,
      unit: item.unit,
      unitPrice: item.unitPrice,
      totalValue: Math.abs(diff) * item.unitPrice,
      performedBy: currentUser.name,
      department: 'Main Store',
      timestamp: new Date().toISOString(),
      notes: reason || 'Physical inventory reconciliation'
    };

    setTransactions(prev => [tx, ...prev]);
  };

  const exportDataToExcel = (type: 'inventory' | 'bills' | 'gin' | 'ledger') => {
    let data: any[] = [];
    let fileName = '';

    if (type === 'inventory') {
      data = items.map(item => ({
        'Item Code': item.code,
        'Description': item.description,
        'Material Group': item.materialGroup,
        'Material Type': item.materialType,
        'Unit': item.unit,
        'Current Stock': item.quantity,
        'Min Stock Alert': item.minQuantity,
        'Unit Price (PKR)': item.unitPrice,
        'Total Valuation (PKR)': item.quantity * item.unitPrice,
        'Location': item.location || 'Store',
        'Last Updated': item.lastUpdated || ''
      }));
      fileName = `Ridan_Inventory_Master_${new Date().toISOString().split('T')[0]}.xlsx`;
    } else if (type === 'bills') {
      data = vendorBills.flatMap(bill => 
        bill.items.map(item => ({
          'Bill Number': bill.billNumber,
          'Date': bill.date,
          'Vendor': bill.vendorName,
          'Item Code': item.itemCode,
          'Description': item.description,
          'Quantity': item.quantity,
          'Unit': item.unit,
          'Unit Price': item.unitPrice,
          'Item Total': item.totalPrice,
          'Bill Subtotal': bill.subtotal,
          'Bill Total': bill.totalAmount,
          'Status': bill.status
        }))
      );
      fileName = `Ridan_Vendor_Bills_${new Date().toISOString().split('T')[0]}.xlsx`;
    } else if (type === 'gin') {
      data = goodsIssues.flatMap(gin =>
        gin.items.map(item => ({
          'GIN Number': gin.ginNumber,
          'Date': gin.date,
          'Department': gin.department,
          'Requested By': gin.requestedBy,
          'Issued By': gin.issuedBy,
          'Purpose': gin.purpose,
          'Item Code': item.itemCode,
          'Description': item.description,
          'Quantity Issued': item.quantity,
          'Unit': item.unit,
          'Unit Cost': item.unitCost,
          'Line Total': item.quantity * item.unitCost,
          'Total GIN Cost': gin.totalCost
        }))
      );
      fileName = `Ridan_Goods_Issue_Notes_${new Date().toISOString().split('T')[0]}.xlsx`;
    } else if (type === 'ledger') {
      data = transactions.map(tx => ({
        'Date & Time': tx.timestamp,
        'Type': tx.type,
        'Ref Type': tx.referenceType,
        'Ref Number': tx.referenceNumber,
        'Item Code': tx.itemCode,
        'Item Description': tx.itemDescription,
        'Qty Change': tx.quantityChange,
        'Prev Stock': tx.previousQuantity,
        'New Stock': tx.newQuantity,
        'Unit': tx.unit,
        'Unit Price': tx.unitPrice,
        'Total Value': tx.totalValue,
        'Department': tx.department || '',
        'Performed By': tx.performedBy,
        'Notes': tx.notes || ''
      }));
      fileName = `Ridan_Stock_Ledger_${new Date().toISOString().split('T')[0]}.xlsx`;
    }

    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
    XLSX.writeFile(wb, fileName);
  };

  const resetAllData = () => {
    if (window.confirm('Reset all inventory, bills, goods issues, demands, and transactions to factory defaults?')) {
      localStorage.clear();
      setItems(INITIAL_ITEMS);
      setVendors(INITIAL_VENDORS);
      setVendorBills(INITIAL_VENDOR_BILLS);
      setGoodsIssues(INITIAL_GOODS_ISSUES);
      setDemands(INITIAL_DEMANDS);
      setTransactions(INITIAL_TRANSACTIONS);
    }
  };

  return (
    <InventoryContext.Provider
      value={{
        items,
        vendors,
        vendorBills,
        goodsIssues,
        demands,
        transactions,
        currentUser,
        activeTab,
        setActiveTab,
        setUserRole,
        addItem,
        updateItem,
        deleteItem,
        addVendor,
        updateVendor,
        deleteVendor,
        receiveVendorBill,
        createGoodsIssue,
        createDemand,
        updateDemandStatus,
        fulfillDemandToGIN,
        adjustStock,
        exportDataToExcel,
        resetAllData
      }}
    >
      {children}
    </InventoryContext.Provider>
  );
};

export const useInventory = () => {
  const context = useContext(InventoryContext);
  if (!context) {
    throw new Error('useInventory must be used within an InventoryProvider');
  }
  return context;
};
