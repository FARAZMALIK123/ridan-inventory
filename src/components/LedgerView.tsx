import React, { useState } from 'react';
import { useInventory } from '../context/InventoryContext';
import { 
  BookOpen, 
  Search, 
  FileSpreadsheet, 
  Filter, 
  Calendar, 
  ArrowDownLeft, 
  ArrowUpRight, 
  RefreshCw, 
  User, 
  Clock 
} from 'lucide-react';

export const LedgerView: React.FC = () => {
  const { transactions, exportDataToExcel } = useInventory();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('ALL');

  const filteredTransactions = transactions.filter(tx => {
    const matchesSearch = 
      tx.referenceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.itemCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.itemDescription.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (tx.department && tx.department.toLowerCase().includes(searchTerm.toLowerCase())) ||
      tx.performedBy.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesType = typeFilter === 'ALL' || tx.type === typeFilter;

    return matchesSearch && matchesType;
  });

  const totalInflow = filteredTransactions.filter(t => t.type === 'IN').reduce((sum, t) => sum + t.totalValue, 0);
  const totalOutflow = filteredTransactions.filter(t => t.type === 'OUT').reduce((sum, t) => sum + t.totalValue, 0);

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Stock Transaction Ledger</h2>
          <p className="text-sm text-slate-500">
            Immutable transaction log of every material movement, intake, department issue, and physical audit adjustment.
          </p>
        </div>

        <button
          onClick={() => exportDataToExcel('ledger')}
          className="flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-xl font-semibold text-sm shadow-xs transition-all"
        >
          <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
          <span>Export Ledger XLSX</span>
        </button>
      </div>

      {/* Filter and Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-stretch md:items-center gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by ref number (e.g. INV-2026-0881, GIN-2026-0412), item, department..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-amber-500/20"
          />
        </div>

        <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
          {(['ALL', 'IN', 'OUT', 'ADJUST'] as const).map(type => (
            <button
              key={type}
              onClick={() => setTypeFilter(type)}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                typeFilter === type ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {type === 'ALL' ? 'All Types' : type}
            </button>
          ))}
        </div>
      </div>

      {/* Stats summary banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="text-xs font-bold text-slate-500 uppercase">Filtered Events</div>
          <div className="text-xl font-black text-slate-900 mt-1">{filteredTransactions.length} records</div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="text-xs font-bold text-emerald-600 uppercase">Total Stock Received (IN)</div>
          <div className="text-xl font-black text-slate-900 font-mono mt-1">PKR {totalInflow.toLocaleString()}</div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="text-xs font-bold text-amber-600 uppercase">Total Stock Issued (OUT)</div>
          <div className="text-xl font-black text-slate-900 font-mono mt-1">PKR {totalOutflow.toLocaleString()}</div>
        </div>
      </div>

      {/* Ledger Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-bold uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Date / Time</th>
                <th className="py-3 px-4 text-center">Type</th>
                <th className="py-3 px-4">Reference</th>
                <th className="py-3 px-4">Material Details</th>
                <th className="py-3 px-4 text-right">Delta Qty</th>
                <th className="py-3 px-4 text-right">Stock Level</th>
                <th className="py-3 px-4 text-right">Valuation (PKR)</th>
                <th className="py-3 px-4">Actor / Dept</th>
                <th className="py-3 px-4">Remarks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-10 text-center text-slate-400">
                    No ledger transactions found matching filter.
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-4 text-slate-500 whitespace-nowrap">
                      <div className="font-bold text-slate-900">
                        {new Date(tx.timestamp).toLocaleDateString()}
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {new Date(tx.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </td>

                    <td className="py-3 px-4 text-center">
                      <span className={`px-2 py-0.5 rounded-md font-bold text-[10px] ${
                        tx.type === 'IN' ? 'bg-emerald-100 text-emerald-800' :
                        tx.type === 'OUT' ? 'bg-amber-100 text-amber-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {tx.type}
                      </span>
                    </td>

                    <td className="py-3 px-4 font-mono font-bold text-slate-700">
                      {tx.referenceNumber}
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">{tx.itemDescription}</div>
                      <div className="text-[10px] font-mono text-slate-400">{tx.itemCode}</div>
                    </td>

                    <td className="py-3 px-4 text-right">
                      <span className={`font-black font-mono ${
                        tx.quantityChange > 0 ? 'text-emerald-700' : 'text-amber-700'
                      }`}>
                        {tx.quantityChange > 0 ? `+${tx.quantityChange}` : tx.quantityChange} {tx.unit}
                      </span>
                    </td>

                    <td className="py-3 px-4 text-right font-mono text-slate-600">
                      <span className="text-slate-400">{tx.previousQuantity}</span> → <span className="font-bold text-slate-900">{tx.newQuantity}</span>
                    </td>

                    <td className="py-3 px-4 text-right font-mono font-bold text-slate-900">
                      PKR {tx.totalValue.toLocaleString()}
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-800">{tx.performedBy}</div>
                      {tx.department && <div className="text-[10px] text-slate-400">{tx.department}</div>}
                    </td>

                    <td className="py-3 px-4 text-slate-500 text-[11px] max-w-[200px] truncate" title={tx.notes}>
                      {tx.notes || '-'}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
