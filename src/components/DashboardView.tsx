import React from 'react';
import { useInventory } from '../context/InventoryContext';
import { 
  Package, 
  Receipt, 
  ArrowUpRight, 
  ClipboardList, 
  AlertTriangle, 
  TrendingUp, 
  Layers, 
  PlusCircle, 
  Send,
  Building2,
  FileSpreadsheet,
  CheckCircle2,
  Clock,
  ArrowRight
} from 'lucide-react';

export const DashboardView: React.FC = () => {
  const { 
    items, 
    vendors, 
    vendorBills, 
    goodsIssues, 
    demands, 
    transactions,
    setActiveTab, 
    exportDataToExcel 
  } = useInventory();

  // Metrics calculations
  const totalStockValue = items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
  const totalItemsCount = items.length;
  const lowStockItems = items.filter(item => item.quantity <= item.minQuantity);
  const pendingDemands = demands.filter(d => d.status === 'Pending');
  
  const totalBillSpend = vendorBills.reduce((sum, bill) => sum + bill.totalAmount, 0);
  const totalGoodsIssuedValue = goodsIssues.reduce((sum, gin) => sum + gin.totalCost, 0);

  // Grouped inventory values
  const foodItems = items.filter(i => i.materialGroup === 'FOOD');
  const nonFoodItems = items.filter(i => i.materialGroup === 'NON-FOOD');
  const foodValue = foodItems.reduce((sum, i) => sum + (i.quantity * i.unitPrice), 0);
  const nonFoodValue = nonFoodItems.reduce((sum, i) => sum + (i.quantity * i.unitPrice), 0);

  const recentTransactions = transactions.slice(0, 6);

  return (
    <div className="space-y-6 pb-10">
      {/* Top Banner / Actions Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-6 rounded-2xl text-white shadow-md">
        <div>
          <div className="flex items-center gap-2 text-amber-400 font-semibold text-xs uppercase tracking-wider mb-1">
            <Building2 className="w-4 h-4" />
            <span>Store Operations Live Dashboard</span>
          </div>
          <h2 className="text-2xl font-black tracking-tight">Ridan Central Inventory Overview</h2>
          <p className="text-slate-300 text-sm mt-1 max-w-xl">
            Real-time material valuation, inventory replenishment, vendor invoicing, and kitchen demand dispatch tracking.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setActiveTab('addVendorBill')}
            className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 px-4 py-2.5 rounded-xl font-bold text-sm shadow-md transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Receive Stock (Bill)</span>
          </button>

          <button
            onClick={() => setActiveTab('createGoodsIssue')}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all"
          >
            <Send className="w-4 h-4 text-emerald-400" />
            <span>Issue Stock (GIN)</span>
          </button>

          <button
            onClick={() => exportDataToExcel('inventory')}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 px-3.5 py-2.5 rounded-xl font-semibold text-sm transition-all"
            title="Download Master Sheet"
          >
            <FileSpreadsheet className="w-4 h-4 text-amber-400" />
            <span>Export Excel</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Stock Valuation */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Stock Value</span>
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-black text-slate-900 tracking-tight">
              PKR {totalStockValue.toLocaleString()}
            </div>
            <div className="flex items-center gap-2 mt-1 text-xs text-slate-500 font-medium">
              <span>{totalItemsCount} catalog SKUs</span>
              <span>•</span>
              <span className="text-emerald-600 font-semibold">{foodItems.length} Food / {nonFoodItems.length} Non-Food</span>
            </div>
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div 
          onClick={() => setActiveTab('inventory')}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:border-red-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Low Stock Alerts</span>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
              lowStockItems.length > 0 ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'
            }`}>
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className={`text-2xl font-black tracking-tight ${lowStockItems.length > 0 ? 'text-red-600' : 'text-slate-900'}`}>
              {lowStockItems.length} Items
            </div>
            <div className="flex items-center justify-between mt-1 text-xs text-slate-500">
              <span>Below safety threshold</span>
              <span className="text-red-600 font-semibold group-hover:underline flex items-center gap-0.5">
                View list <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </div>
        </div>

        {/* Pending Department Demands */}
        <div 
          onClick={() => setActiveTab('demands')}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:border-amber-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Pending Demands</span>
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <ClipboardList className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-black text-slate-900 tracking-tight">
              {pendingDemands.length} Requisitions
            </div>
            <div className="flex items-center justify-between mt-1 text-xs text-slate-500">
              <span>Awaiting Manager Approval</span>
              <span className="text-blue-600 font-semibold group-hover:underline flex items-center gap-0.5">
                Review <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </div>
        </div>

        {/* Vendor Invoices Recorded */}
        <div 
          onClick={() => setActiveTab('vendorBills')}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:border-slate-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Purchases Recorded</span>
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <Receipt className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-black text-slate-900 tracking-tight">
              PKR {totalBillSpend.toLocaleString()}
            </div>
            <div className="flex items-center justify-between mt-1 text-xs text-slate-500">
              <span>{vendorBills.length} Invoices / {vendors.length} Vendors</span>
              <span className="text-purple-600 font-semibold group-hover:underline flex items-center gap-0.5">
                Details <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Valuation Split & Quick Requisition Approvals */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Stock Category Split & Low Stock Alert table */}
        <div className="lg:col-span-2 space-y-6">
          {/* Category Valuation Bar */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold text-slate-900 text-base">Inventory Valuation by Material Group</h3>
                <p className="text-xs text-slate-500">Food stuff vs Packaging & Non-Food assets</p>
              </div>
              <div className="text-right">
                <div className="text-xs font-bold text-slate-500">Total Valuation</div>
                <div className="text-base font-black text-slate-900">PKR {totalStockValue.toLocaleString()}</div>
              </div>
            </div>

            {/* Progress split bar */}
            <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden flex shadow-inner">
              <div 
                style={{ width: `${totalStockValue > 0 ? (foodValue / totalStockValue) * 100 : 50}%` }}
                className="bg-emerald-500 h-full transition-all duration-500"
                title={`Food Stuff: PKR ${foodValue.toLocaleString()}`}
              />
              <div 
                style={{ width: `${totalStockValue > 0 ? (nonFoodValue / totalStockValue) * 100 : 50}%` }}
                className="bg-amber-500 h-full transition-all duration-500"
                title={`Non-Food & Packaging: PKR ${nonFoodValue.toLocaleString()}`}
              />
            </div>

            <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-slate-100">
              <div className="flex items-center gap-3">
                <span className="w-3.5 h-3.5 rounded-md bg-emerald-500 shrink-0"></span>
                <div>
                  <div className="text-xs font-semibold text-slate-500">FOOD MATERIAL GROUP</div>
                  <div className="text-sm font-black text-slate-900">PKR {foodValue.toLocaleString()}</div>
                  <div className="text-[11px] text-slate-400">{foodItems.length} active items in storage</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="w-3.5 h-3.5 rounded-md bg-amber-500 shrink-0"></span>
                <div>
                  <div className="text-xs font-semibold text-slate-500">NON-FOOD & PACKAGING</div>
                  <div className="text-sm font-black text-slate-900">PKR {nonFoodValue.toLocaleString()}</div>
                  <div className="text-[11px] text-slate-400">{nonFoodItems.length} active items in storage</div>
                </div>
              </div>
            </div>
          </div>

          {/* Low Stock Items Warning Table */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-500" />
                <h3 className="font-bold text-slate-900 text-base">Critical Reorder Warning Items</h3>
              </div>
              <button 
                onClick={() => setActiveTab('inventory')}
                className="text-xs font-bold text-amber-600 hover:text-amber-700"
              >
                Open Full Inventory →
              </button>
            </div>

            {lowStockItems.length === 0 ? (
              <div className="p-8 text-center bg-slate-50 rounded-xl border border-dashed border-slate-200">
                <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                <p className="text-sm font-bold text-slate-700">All inventory items are healthy!</p>
                <p className="text-xs text-slate-400">Every item is currently above its minimum safety buffer.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500 font-semibold uppercase tracking-wider border-y border-slate-100">
                    <tr>
                      <th className="py-2.5 px-3">Item Code</th>
                      <th className="py-2.5 px-3">Description</th>
                      <th className="py-2.5 px-3 text-center">Unit</th>
                      <th className="py-2.5 px-3 text-right">Current Stock</th>
                      <th className="py-2.5 px-3 text-right">Min Threshold</th>
                      <th className="py-2.5 px-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {lowStockItems.slice(0, 5).map((item) => (
                      <tr key={item.id} className="hover:bg-red-50/40 transition-colors">
                        <td className="py-2.5 px-3 font-mono font-bold text-slate-700">{item.code}</td>
                        <td className="py-2.5 px-3 font-semibold text-slate-900">{item.description}</td>
                        <td className="py-2.5 px-3 text-center">
                          <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-bold text-[10px]">
                            {item.unit}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-right font-black text-red-600">
                          {item.quantity}
                        </td>
                        <td className="py-2.5 px-3 text-right text-slate-500 font-bold">
                          {item.minQuantity}
                        </td>
                        <td className="py-2.5 px-3 text-right">
                          <button
                            onClick={() => setActiveTab('addVendorBill')}
                            className="px-2.5 py-1 bg-amber-500 hover:bg-amber-600 text-white rounded-lg font-bold text-[10px] transition-colors"
                          >
                            Receive Bill
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Right 1 Col: Recent Ledger Activity */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-slate-500" />
                <h3 className="font-bold text-slate-900 text-base">Recent Stock Activity</h3>
              </div>
              <button 
                onClick={() => setActiveTab('ledger')}
                className="text-xs font-bold text-amber-600 hover:text-amber-700"
              >
                View Ledger →
              </button>
            </div>

            <div className="space-y-3">
              {recentTransactions.map((tx) => (
                <div 
                  key={tx.id} 
                  className="p-3 rounded-xl border border-slate-100 bg-slate-50/70 hover:bg-slate-50 transition-all flex items-start gap-3 text-xs"
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 font-bold text-xs ${
                    tx.type === 'IN' 
                      ? 'bg-emerald-100 text-emerald-700' 
                      : tx.type === 'OUT' 
                      ? 'bg-amber-100 text-amber-700' 
                      : 'bg-blue-100 text-blue-700'
                  }`}>
                    {tx.type}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900 truncate">{tx.itemDescription}</span>
                      <span className={`font-black ${
                        tx.quantityChange > 0 ? 'text-emerald-600' : 'text-amber-600'
                      }`}>
                        {tx.quantityChange > 0 ? `+${tx.quantityChange}` : tx.quantityChange} {tx.unit}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-400 mt-1">
                      <span>{tx.referenceNumber} • {tx.department || 'Store'}</span>
                      <span>{new Date(tx.timestamp).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 mt-4">
            <button
              onClick={() => setActiveTab('ledger')}
              className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl font-bold text-xs transition-colors text-center"
            >
              Open Full Audit Trail & Ledger
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
