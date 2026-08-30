import React, { useState } from 'react';
import { useInventory } from '../context/InventoryContext';
import { 
  BarChart3, 
  FileSpreadsheet, 
  TrendingUp, 
  Building2, 
  Receipt, 
  ArrowUpRight, 
  PieChart, 
  Calendar,
  Layers,
  Sparkles
} from 'lucide-react';

export const ReportsHubView: React.FC = () => {
  const { items, vendorBills, goodsIssues, exportDataToExcel } = useInventory();
  const [activeReportTab, setActiveReportTab] = useState<'consumption' | 'vendorSpend' | 'valuation'>('consumption');

  // Vendor spend aggregation
  const vendorSpendMap: Record<string, { name: string; count: number; total: number }> = {};
  vendorBills.forEach(bill => {
    if (!vendorSpendMap[bill.vendorId]) {
      vendorSpendMap[bill.vendorId] = { name: bill.vendorName, count: 0, total: 0 };
    }
    vendorSpendMap[bill.vendorId].count += 1;
    vendorSpendMap[bill.vendorId].total += bill.totalAmount;
  });
  const vendorSpendList = Object.values(vendorSpendMap).sort((a, b) => b.total - a.total);

  // Department consumption aggregation
  const deptConsumptionMap: Record<string, { dept: string; count: number; totalCost: number }> = {};
  goodsIssues.forEach(gin => {
    if (!deptConsumptionMap[gin.department]) {
      deptConsumptionMap[gin.department] = { dept: gin.department, count: 0, totalCost: 0 };
    }
    deptConsumptionMap[gin.department].count += 1;
    deptConsumptionMap[gin.department].totalCost += gin.totalCost;
  });
  const deptConsumptionList = Object.values(deptConsumptionMap).sort((a, b) => b.totalCost - a.totalCost);

  // Top valued stock items
  const topValuedItems = [...items].sort((a, b) => (b.quantity * b.unitPrice) - (a.quantity * a.unitPrice)).slice(0, 8);

  const totalStockValue = items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
  const totalBillsVolume = vendorBills.reduce((sum, b) => sum + b.totalAmount, 0);
  const totalConsumedValue = goodsIssues.reduce((sum, g) => sum + g.totalCost, 0);

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Reports & Business Intelligence Hub</h2>
          <p className="text-sm text-slate-500">
            Executive financial summaries, vendor spend breakdowns, and department material consumption analytics.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => exportDataToExcel('bills')}
            className="flex items-center gap-2 px-3.5 py-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-xl font-bold text-xs shadow-xs"
          >
            <FileSpreadsheet className="w-4 h-4 text-purple-600" />
            <span>Bills Report</span>
          </button>
          <button
            onClick={() => exportDataToExcel('gin')}
            className="flex items-center gap-2 px-3.5 py-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-xl font-bold text-xs shadow-xs"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
            <span>GIN Report</span>
          </button>
        </div>
      </div>

      {/* Highlights Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Warehouse Valuation</div>
          <div className="text-2xl font-black text-slate-900 font-mono mt-1">PKR {totalStockValue.toLocaleString()}</div>
          <div className="text-xs text-slate-400 mt-1">{items.length} active inventory items</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-xs font-bold text-purple-600 uppercase tracking-wider">Total Procurement Spend</div>
          <div className="text-2xl font-black text-slate-900 font-mono mt-1">PKR {totalBillsVolume.toLocaleString()}</div>
          <div className="text-xs text-slate-400 mt-1">{vendorBills.length} invoices registered</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Total Department Consumption</div>
          <div className="text-2xl font-black text-slate-900 font-mono mt-1">PKR {totalConsumedValue.toLocaleString()}</div>
          <div className="text-xs text-slate-400 mt-1">{goodsIssues.length} goods issue notes</div>
        </div>
      </div>

      {/* Tabs for Reports */}
      <div className="flex items-center bg-slate-200/70 p-1 rounded-xl w-fit border border-slate-200">
        <button
          onClick={() => setActiveReportTab('consumption')}
          className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
            activeReportTab === 'consumption'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Department Consumption
        </button>
        <button
          onClick={() => setActiveReportTab('vendorSpend')}
          className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
            activeReportTab === 'vendorSpend'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Vendor Spend Breakdown
        </button>
        <button
          onClick={() => setActiveReportTab('valuation')}
          className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
            activeReportTab === 'valuation'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Top Valued Stock Assets
        </button>
      </div>

      {/* Report Tab 1: Department Consumption */}
      {activeReportTab === 'consumption' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Material Consumption by Kitchen & Station</h3>
              <p className="text-xs text-slate-500">Ranking departments by highest cost of raw materials drawn.</p>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            {deptConsumptionList.map((item, idx) => {
              const percentage = totalConsumedValue > 0 ? (item.totalCost / totalConsumedValue) * 100 : 0;
              return (
                <div key={idx} className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center text-[10px]">
                        {idx + 1}
                      </span>
                      <span className="font-bold text-slate-900 text-sm">{item.dept}</span>
                    </div>
                    <div className="text-right">
                      <span className="font-black text-slate-900 font-mono text-sm">
                        PKR {item.totalCost.toLocaleString()}
                      </span>
                      <span className="text-slate-400 text-[11px] ml-2">({percentage.toFixed(1)}%)</span>
                    </div>
                  </div>

                  <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                    <div 
                      style={{ width: `${percentage}%` }}
                      className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                    />
                  </div>

                  <div className="text-[11px] text-slate-400">
                    {item.count} GIN dispatches recorded
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Report Tab 2: Vendor Spend */}
      {activeReportTab === 'vendorSpend' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Vendor Spend Breakdown & Ledger Volume</h3>
              <p className="text-xs text-slate-500">Ranking suppliers by total purchasing volume.</p>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            {vendorSpendList.map((vendor, idx) => {
              const percentage = totalBillsVolume > 0 ? (vendor.total / totalBillsVolume) * 100 : 0;
              return (
                <div key={idx} className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-purple-100 text-purple-800 font-bold flex items-center justify-center text-[10px]">
                        {idx + 1}
                      </span>
                      <span className="font-bold text-slate-900 text-sm">{vendor.name}</span>
                    </div>
                    <div className="text-right">
                      <span className="font-black text-slate-900 font-mono text-sm">
                        PKR {vendor.total.toLocaleString()}
                      </span>
                      <span className="text-slate-400 text-[11px] ml-2">({percentage.toFixed(1)}%)</span>
                    </div>
                  </div>

                  <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                    <div 
                      style={{ width: `${percentage}%` }}
                      className="bg-purple-600 h-full rounded-full transition-all duration-500"
                    />
                  </div>

                  <div className="text-[11px] text-slate-400">
                    {vendor.count} delivered invoices recorded
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Report Tab 3: Top Valued Stock Assets */}
      {activeReportTab === 'valuation' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div>
            <h3 className="font-bold text-slate-900 text-base">Highest Capital Value Inventory Assets</h3>
            <p className="text-xs text-slate-500">Materials holding the largest share of stored working capital.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 font-bold uppercase border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-3">Item Code</th>
                  <th className="py-2.5 px-3">Description</th>
                  <th className="py-2.5 px-3">Category</th>
                  <th className="py-2.5 px-3 text-right">Holding Qty</th>
                  <th className="py-2.5 px-3 text-right">Unit Price</th>
                  <th className="py-2.5 px-3 text-right">Capital Valuation</th>
                  <th className="py-2.5 px-3 text-right">% of Total Stock</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {topValuedItems.map((item, idx) => {
                  const val = item.quantity * item.unitPrice;
                  const pct = totalStockValue > 0 ? (val / totalStockValue) * 100 : 0;
                  return (
                    <tr key={item.id} className="hover:bg-slate-50">
                      <td className="py-3 px-3 font-mono font-bold text-slate-700">{item.code}</td>
                      <td className="py-3 px-3 font-bold text-slate-900">{item.description}</td>
                      <td className="py-3 px-3 text-slate-500">{item.materialType}</td>
                      <td className="py-3 px-3 text-right font-mono font-bold text-slate-900">
                        {item.quantity} {item.unit}
                      </td>
                      <td className="py-3 px-3 text-right font-mono text-slate-600">
                        PKR {item.unitPrice.toLocaleString()}
                      </td>
                      <td className="py-3 px-3 text-right font-mono font-black text-slate-900">
                        PKR {val.toLocaleString()}
                      </td>
                      <td className="py-3 px-3 text-right font-bold text-amber-600">
                        {pct.toFixed(1)}%
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
