import React, { useState } from 'react';
import { useInventory } from '../context/InventoryContext';
import { VendorBill } from '../types';
import { 
  Receipt, 
  Plus, 
  Search, 
  FileSpreadsheet, 
  Calendar, 
  Building2, 
  Eye, 
  CheckCircle2, 
  Clock, 
  ExternalLink,
  ChevronRight,
  Sparkles
} from 'lucide-react';

export const VendorBillsView: React.FC = () => {
  const { vendorBills, setActiveTab, exportDataToExcel, currentUser } = useInventory();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [selectedBill, setSelectedBill] = useState<VendorBill | null>(null);

  const isManager = currentUser.role === 'Manager';

  const filteredBills = vendorBills.filter(bill => {
    const matchesSearch = 
      bill.billNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bill.vendorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bill.items.some(i => i.description.toLowerCase().includes(searchTerm.toLowerCase()) || i.itemCode.includes(searchTerm));

    const matchesStatus = statusFilter === 'ALL' || bill.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalSpent = filteredBills.reduce((sum, b) => sum + b.totalAmount, 0);

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Vendor Bills & Invoices</h2>
          <p className="text-sm text-slate-500">
            Audit trail of all vendor consignments received, price verification, and stock intake records.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => exportDataToExcel('bills')}
            className="flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-xl font-semibold text-sm shadow-xs transition-all"
          >
            <FileSpreadsheet className="w-4 h-4 text-purple-600" />
            <span>Export Bills XLSX</span>
          </button>

          {isManager && (
            <button
              onClick={() => setActiveTab('addVendorBill')}
              className="flex items-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold text-sm shadow-sm transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Receive New Bill (Stock IN)</span>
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
            placeholder="Search by invoice number (e.g. INV-2026-0881), vendor name, or received item..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-amber-500/20"
          />
        </div>

        <div className="flex items-center gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-hidden"
          >
            <option value="ALL">All Bill Statuses</option>
            <option value="Received">Received</option>
            <option value="Verified">Verified</option>
            <option value="Paid">Paid</option>
            <option value="Pending">Pending</option>
          </select>
        </div>
      </div>

      {/* Summary */}
      <div className="flex items-center justify-between text-xs text-slate-500 px-1">
        <span>Showing <strong className="text-slate-900">{filteredBills.length}</strong> invoices</span>
        <span>Total Bill Volume: <strong className="text-slate-900 font-mono">PKR {totalSpent.toLocaleString()}</strong></span>
      </div>

      {/* Bills Grid / Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredBills.length === 0 ? (
          <div className="col-span-full bg-white p-12 text-center rounded-2xl border border-dashed border-slate-200 text-slate-400">
            <Receipt className="w-8 h-8 mx-auto mb-2 text-slate-300" />
            <p className="font-bold text-slate-700">No vendor bills recorded yet.</p>
            <p className="text-xs mt-1">Click "Receive New Bill" to record your first vendor delivery invoice.</p>
          </div>
        ) : (
          filteredBills.map((bill) => (
            <div 
              key={bill.id}
              onClick={() => setSelectedBill(bill)}
              className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:border-amber-400 hover:shadow-sm transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
                    {bill.billNumber}
                  </span>
                  <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                    bill.status === 'Paid' ? 'bg-emerald-100 text-emerald-800' :
                    bill.status === 'Verified' ? 'bg-blue-100 text-blue-800' :
                    'bg-amber-100 text-amber-800'
                  }`}>
                    {bill.status}
                  </span>
                </div>

                <h3 className="font-bold text-slate-900 text-base group-hover:text-amber-600 transition-colors line-clamp-1">
                  {bill.vendorName}
                </h3>

                <div className="flex items-center gap-2 text-xs text-slate-400 mt-1 mb-3">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{new Date(bill.date).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                  <span>•</span>
                  <span>{bill.items.length} line items</span>
                </div>

                {/* Items summary */}
                <div className="space-y-1 bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-xs">
                  {bill.items.slice(0, 2).map((item, idx) => (
                    <div key={idx} className="flex justify-between text-slate-600">
                      <span className="truncate max-w-[170px]">{item.description}</span>
                      <span className="font-mono font-semibold">{item.quantity} {item.unit}</span>
                    </div>
                  ))}
                  {bill.items.length > 2 && (
                    <div className="text-[10px] font-bold text-slate-400 text-right pt-0.5">
                      +{bill.items.length - 2} more items...
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <div className="text-[10px] uppercase font-bold text-slate-400">Total Invoice Amount</div>
                  <div className="text-base font-black text-slate-900 font-mono">
                    PKR {bill.totalAmount.toLocaleString()}
                  </div>
                </div>

                <button className="text-xs font-bold text-amber-600 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                  <span>View Details</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Bill Detail Modal */}
      {selectedBill && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6 border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg">
                    {selectedBill.billNumber}
                  </span>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                    {selectedBill.status}
                  </span>
                </div>
                <h3 className="text-xl font-black text-slate-900 mt-1">{selectedBill.vendorName}</h3>
                <p className="text-xs text-slate-500">Invoice Date: {selectedBill.date}</p>
              </div>

              <button
                onClick={() => setSelectedBill(null)}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 flex items-center justify-center text-sm font-bold"
              >
                ✕
              </button>
            </div>

            {/* Note / Remarks */}
            {selectedBill.notes && (
              <div className="my-4 p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900">
                <span className="font-bold">Receiving Note:</span> {selectedBill.notes}
              </div>
            )}

            {/* Items Table */}
            <div className="mt-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Consignment Line Items</h4>
              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-600 font-bold uppercase border-b border-slate-200">
                    <tr>
                      <th className="py-2.5 px-3">Item Code</th>
                      <th className="py-2.5 px-3">Description</th>
                      <th className="py-2.5 px-3 text-center">Unit</th>
                      <th className="py-2.5 px-3 text-right">Qty</th>
                      <th className="py-2.5 px-3 text-right">Unit Rate</th>
                      <th className="py-2.5 px-3 text-right">Total (PKR)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {selectedBill.items.map((item, idx) => (
                      <tr key={idx}>
                        <td className="py-2.5 px-3 font-mono font-bold text-slate-700">{item.itemCode}</td>
                        <td className="py-2.5 px-3 font-semibold text-slate-900">{item.description}</td>
                        <td className="py-2.5 px-3 text-center">{item.unit}</td>
                        <td className="py-2.5 px-3 text-right font-bold text-slate-900">{item.quantity}</td>
                        <td className="py-2.5 px-3 text-right font-mono">{item.unitPrice.toLocaleString()}</td>
                        <td className="py-2.5 px-3 text-right font-mono font-bold text-slate-900">
                          {item.totalPrice.toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Bill Totals */}
            <div className="mt-4 p-4 bg-slate-50 rounded-xl space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-mono font-bold">PKR {selectedBill.subtotal.toLocaleString()}</span>
              </div>
              {selectedBill.tax > 0 && (
                <div className="flex justify-between text-slate-600">
                  <span>Sales Tax / Levies</span>
                  <span className="font-mono font-bold">PKR {selectedBill.tax.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-black text-slate-900 pt-2 border-t border-slate-200">
                <span>Net Payable Amount</span>
                <span className="font-mono text-amber-600">PKR {selectedBill.totalAmount.toLocaleString()}</span>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setSelectedBill(null)}
                className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold shadow-xs"
              >
                Close Voucher
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
