import React, { useState } from 'react';
import { useInventory } from '../context/InventoryContext';
import { GoodsIssueNote } from '../types';
import { 
  ArrowUpRight, 
  Plus, 
  Search, 
  FileSpreadsheet, 
  Calendar, 
  Building2, 
  User, 
  Send,
  Printer,
  ChevronRight,
  Sparkles
} from 'lucide-react';

export const GoodsIssueView: React.FC = () => {
  const { goodsIssues, setActiveTab, exportDataToExcel, currentUser } = useInventory();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState<string>('ALL');
  const [selectedGIN, setSelectedGIN] = useState<GoodsIssueNote | null>(null);

  const isManager = currentUser.role === 'Manager';

  const filteredIssues = goodsIssues.filter(gin => {
    const matchesSearch = 
      gin.ginNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      gin.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      gin.requestedBy.toLowerCase().includes(searchTerm.toLowerCase()) ||
      gin.items.some(i => i.description.toLowerCase().includes(searchTerm.toLowerCase()) || i.itemCode.includes(searchTerm));

    const matchesDept = departmentFilter === 'ALL' || gin.department === departmentFilter;

    return matchesSearch && matchesDept;
  });

  const totalCost = filteredIssues.reduce((sum, g) => sum + g.totalCost, 0);

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Goods Issue Notes (GIN)</h2>
          <p className="text-sm text-slate-500">
            Log of all raw materials, meat, spices, and packaging issued to internal kitchens and departments.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => exportDataToExcel('gin')}
            className="flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-xl font-semibold text-sm shadow-xs transition-all"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
            <span>Export GINs XLSX</span>
          </button>

          {isManager && (
            <button
              onClick={() => setActiveTab('createGoodsIssue')}
              className="flex items-center gap-2 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-sm shadow-sm transition-all"
            >
              <Send className="w-4 h-4 text-amber-400" />
              <span>Create New GIN (Stock OUT)</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter and Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-stretch md:items-center gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by GIN number (e.g. GIN-2026-0412), department, chef name, or material..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-amber-500/20"
          />
        </div>
      </div>

      {/* Summary */}
      <div className="flex items-center justify-between text-xs text-slate-500 px-1">
        <span>Showing <strong className="text-slate-900">{filteredIssues.length}</strong> goods issue vouchers</span>
        <span>Issued Materials Cost: <strong className="text-slate-900 font-mono">PKR {totalCost.toLocaleString()}</strong></span>
      </div>

      {/* GIN Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredIssues.length === 0 ? (
          <div className="col-span-full bg-white p-12 text-center rounded-2xl border border-dashed border-slate-200 text-slate-400">
            <ArrowUpRight className="w-8 h-8 mx-auto mb-2 text-slate-300" />
            <p className="font-bold text-slate-700">No goods issue notes found.</p>
            <p className="text-xs mt-1">Issue ingredients to kitchen stations to generate vouchers.</p>
          </div>
        ) : (
          filteredIssues.map((gin) => (
            <div 
              key={gin.id}
              onClick={() => setSelectedGIN(gin)}
              className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:border-emerald-400 hover:shadow-sm transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
                    {gin.ginNumber}
                  </span>
                  <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                    {gin.status}
                  </span>
                </div>

                <h3 className="font-bold text-slate-900 text-base group-hover:text-emerald-700 transition-colors line-clamp-1">
                  {gin.department}
                </h3>

                <div className="flex items-center gap-2 text-xs text-slate-400 mt-1 mb-2">
                  <User className="w-3.5 h-3.5" />
                  <span className="text-slate-600 font-medium">Req: {gin.requestedBy}</span>
                  <span>•</span>
                  <span>{gin.purpose}</span>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{new Date(gin.date).toLocaleDateString()}</span>
                  <span>•</span>
                  <span>{gin.items.length} items dispatched</span>
                </div>

                {/* Items preview */}
                <div className="space-y-1 bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-xs">
                  {gin.items.slice(0, 2).map((item, idx) => (
                    <div key={idx} className="flex justify-between text-slate-600">
                      <span className="truncate max-w-[170px]">{item.description}</span>
                      <span className="font-mono font-bold text-emerald-700">{item.quantity} {item.unit}</span>
                    </div>
                  ))}
                  {gin.items.length > 2 && (
                    <div className="text-[10px] font-bold text-slate-400 text-right pt-0.5">
                      +{gin.items.length - 2} more items...
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <div className="text-[10px] uppercase font-bold text-slate-400">Total Material Cost</div>
                  <div className="text-base font-black text-slate-900 font-mono">
                    PKR {gin.totalCost.toLocaleString()}
                  </div>
                </div>

                <button className="text-xs font-bold text-emerald-700 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                  <span>View Voucher</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* GIN Detail / Printable Modal */}
      {selectedGIN && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6 border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg">
                    {selectedGIN.ginNumber}
                  </span>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                    {selectedGIN.status}
                  </span>
                </div>
                <h3 className="text-xl font-black text-slate-900 mt-1">{selectedGIN.department}</h3>
                <p className="text-xs text-slate-500">
                  Date: {selectedGIN.date} • Issued By: {selectedGIN.issuedBy} • Requested By: {selectedGIN.requestedBy}
                </p>
              </div>

              <button
                onClick={() => setSelectedGIN(null)}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 flex items-center justify-center text-sm font-bold"
              >
                ✕
              </button>
            </div>

            {selectedGIN.notes && (
              <div className="my-4 p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-700">
                <span className="font-bold">Purpose / Notes:</span> {selectedGIN.notes}
              </div>
            )}

            {/* Items Table */}
            <div className="mt-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Dispatched Materials</h4>
              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-600 font-bold uppercase border-b border-slate-200">
                    <tr>
                      <th className="py-2.5 px-3">Item Code</th>
                      <th className="py-2.5 px-3">Description</th>
                      <th className="py-2.5 px-3 text-center">Unit</th>
                      <th className="py-2.5 px-3 text-right">Qty Issued</th>
                      <th className="py-2.5 px-3 text-right">Unit Valuation</th>
                      <th className="py-2.5 px-3 text-right">Total Cost</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {selectedGIN.items.map((item, idx) => (
                      <tr key={idx}>
                        <td className="py-2.5 px-3 font-mono font-bold text-slate-700">{item.itemCode}</td>
                        <td className="py-2.5 px-3 font-semibold text-slate-900">{item.description}</td>
                        <td className="py-2.5 px-3 text-center">{item.unit}</td>
                        <td className="py-2.5 px-3 text-right font-bold text-emerald-700">{item.quantity}</td>
                        <td className="py-2.5 px-3 text-right font-mono">PKR {item.unitCost.toLocaleString()}</td>
                        <td className="py-2.5 px-3 text-right font-mono font-bold text-slate-900">
                          PKR {(item.quantity * item.unitCost).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-4 p-4 bg-slate-900 text-white rounded-xl flex items-center justify-between text-xs">
              <span>Total Material Cost Consumed:</span>
              <span className="text-base font-black font-mono text-amber-400">
                PKR {selectedGIN.totalCost.toLocaleString()}
              </span>
            </div>

            <div className="mt-6 flex justify-between items-center">
              <div className="text-[11px] text-slate-400">
                Authorized Signature: __________________
              </div>
              <button
                onClick={() => setSelectedGIN(null)}
                className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
