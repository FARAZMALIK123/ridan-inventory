import React, { useState } from 'react';
import { useInventory } from '../context/InventoryContext';
import { DemandRequisition } from '../types';
import confetti from 'canvas-confetti';
import { 
  ClipboardList, 
  Plus, 
  Search, 
  CheckCircle, 
  XCircle, 
  Send, 
  AlertCircle, 
  Clock, 
  Building2,
  Calendar,
  Sparkles,
  ChevronRight
} from 'lucide-react';

export const DemandsView: React.FC = () => {
  const { demands, updateDemandStatus, fulfillDemandToGIN, setActiveTab, currentUser } = useInventory();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [selectedDemand, setSelectedDemand] = useState<DemandRequisition | null>(null);

  const isManager = currentUser.role === 'Manager';

  const filteredDemands = demands.filter(d => {
    const matchesSearch = 
      d.demandNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.requestedBy.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.items.some(i => i.description.toLowerCase().includes(searchTerm.toLowerCase()) || i.itemCode.includes(searchTerm));

    const matchesStatus = statusFilter === 'ALL' || d.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleApprove = (demandId: string) => {
    updateDemandStatus(demandId, 'Approved');
    if (selectedDemand?.id === demandId) {
      setSelectedDemand(prev => prev ? { ...prev, status: 'Approved' } : null);
    }
  };

  const handleReject = (demandId: string) => {
    if (window.confirm('Are you sure you want to reject this requisition?')) {
      updateDemandStatus(demandId, 'Rejected');
      if (selectedDemand?.id === demandId) {
        setSelectedDemand(prev => prev ? { ...prev, status: 'Rejected' } : null);
      }
    }
  };

  const handleFulfill = (demandId: string) => {
    const ginId = fulfillDemandToGIN(demandId);
    if (ginId) {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 }
      });
      alert('Requisition successfully fulfilled! A Goods Issue Note (GIN) has been created and store stock deducted.');
      setSelectedDemand(null);
      setActiveTab('goodsIssue');
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Department Demands & Requisitions</h2>
          <p className="text-sm text-slate-500">
            Internal material requests submitted by kitchen chefs and department heads for stock replenishment.
          </p>
        </div>

        <button
          onClick={() => setActiveTab('createDemand')}
          className="flex items-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold text-sm shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Demand</span>
        </button>
      </div>

      {/* Search & Status Filter */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-stretch md:items-center gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by demand number (e.g. DEM-2026-015), department, chef..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-amber-500/20"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700"
        >
          <option value="ALL">All Requisition Statuses</option>
          <option value="Pending">Pending Review</option>
          <option value="Approved">Approved (Ready to Fulfill)</option>
          <option value="Fulfilled">Fulfilled (Dispatched)</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      {/* Demands Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDemands.length === 0 ? (
          <div className="col-span-full bg-white p-12 text-center rounded-2xl border border-dashed border-slate-200 text-slate-400">
            <ClipboardList className="w-8 h-8 mx-auto mb-2 text-slate-300" />
            <p className="font-bold text-slate-700">No demands found.</p>
            <p className="text-xs mt-1">Submit department material requisitions to see them listed here.</p>
          </div>
        ) : (
          filteredDemands.map((demand) => (
            <div 
              key={demand.id}
              onClick={() => setSelectedDemand(demand)}
              className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:border-blue-400 hover:shadow-sm transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
                    {demand.demandNumber}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-md ${
                      demand.priority === 'Urgent' ? 'bg-red-100 text-red-800' :
                      demand.priority === 'Critical' ? 'bg-purple-100 text-purple-800' :
                      'bg-slate-100 text-slate-700'
                    }`}>
                      {demand.priority}
                    </span>
                    <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                      demand.status === 'Fulfilled' ? 'bg-emerald-100 text-emerald-800' :
                      demand.status === 'Approved' ? 'bg-blue-100 text-blue-800' :
                      demand.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                      'bg-amber-100 text-amber-800'
                    }`}>
                      {demand.status}
                    </span>
                  </div>
                </div>

                <h3 className="font-bold text-slate-900 text-base group-hover:text-blue-600 transition-colors line-clamp-1">
                  {demand.department}
                </h3>

                <div className="flex items-center gap-2 text-xs text-slate-400 mt-1 mb-3">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{demand.requestedBy}</span>
                  <span>•</span>
                  <span>{new Date(demand.date).toLocaleDateString()}</span>
                </div>

                {/* Items preview */}
                <div className="space-y-1 bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-xs">
                  {demand.items.slice(0, 2).map((item, idx) => (
                    <div key={idx} className="flex justify-between text-slate-600">
                      <span className="truncate max-w-[170px]">{item.description}</span>
                      <span className="font-mono font-bold text-slate-800">{item.requestedQty} {item.unit}</span>
                    </div>
                  ))}
                  {demand.items.length > 2 && (
                    <div className="text-[10px] font-bold text-slate-400 text-right pt-0.5">
                      +{demand.items.length - 2} more items requested...
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">
                  {demand.items.length} materials requested
                </span>

                <button className="text-xs font-bold text-blue-600 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                  <span>Review Demand</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Demand Modal with Approval & Fulfillment Controls */}
      {selectedDemand && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6 border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg">
                    {selectedDemand.demandNumber}
                  </span>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                    selectedDemand.status === 'Fulfilled' ? 'bg-emerald-100 text-emerald-800' :
                    selectedDemand.status === 'Approved' ? 'bg-blue-100 text-blue-800' :
                    'bg-amber-100 text-amber-800'
                  }`}>
                    {selectedDemand.status}
                  </span>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                    Priority: {selectedDemand.priority}
                  </span>
                </div>
                <h3 className="text-xl font-black text-slate-900 mt-1">{selectedDemand.department}</h3>
                <p className="text-xs text-slate-500">
                  Requested By: {selectedDemand.requestedBy} • Date: {selectedDemand.date}
                </p>
              </div>

              <button
                onClick={() => setSelectedDemand(null)}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 flex items-center justify-center text-sm font-bold"
              >
                ✕
              </button>
            </div>

            {selectedDemand.notes && (
              <div className="my-4 p-3 bg-blue-50 rounded-xl border border-blue-200 text-xs text-blue-900">
                <span className="font-bold">Chef / Dept Note:</span> {selectedDemand.notes}
              </div>
            )}

            {/* Requested Items Table */}
            <div className="mt-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Requested Material Items</h4>
              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-600 font-bold uppercase border-b border-slate-200">
                    <tr>
                      <th className="py-2.5 px-3">Item Code</th>
                      <th className="py-2.5 px-3">Description</th>
                      <th className="py-2.5 px-3 text-center">Unit</th>
                      <th className="py-2.5 px-3 text-right">Requested Qty</th>
                      <th className="py-2.5 px-3 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {selectedDemand.items.map((item, idx) => (
                      <tr key={idx}>
                        <td className="py-2.5 px-3 font-mono font-bold text-slate-700">{item.itemCode}</td>
                        <td className="py-2.5 px-3 font-semibold text-slate-900">{item.description}</td>
                        <td className="py-2.5 px-3 text-center">{item.unit}</td>
                        <td className="py-2.5 px-3 text-right font-bold text-slate-900">{item.requestedQty}</td>
                        <td className="py-2.5 px-3 text-right text-slate-500">
                          {selectedDemand.status === 'Fulfilled' ? 'Dispatched' : 'Pending Fulfillment'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Actions for Manager */}
            {isManager && (
              <div className="mt-6 p-4 bg-slate-50 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-slate-500">
                  Manager Workflow Actions:
                </div>

                <div className="flex items-center gap-2">
                  {selectedDemand.status === 'Pending' && (
                    <>
                      <button
                        onClick={() => handleReject(selectedDemand.id)}
                        className="px-3.5 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors"
                      >
                        <XCircle className="w-4 h-4" />
                        <span>Reject</span>
                      </button>
                      <button
                        onClick={() => handleApprove(selectedDemand.id)}
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors"
                      >
                        <CheckCircle className="w-4 h-4" />
                        <span>Approve Demand</span>
                      </button>
                    </>
                  )}

                  {(selectedDemand.status === 'Approved' || selectedDemand.status === 'Pending') && (
                    <button
                      onClick={() => handleFulfill(selectedDemand.id)}
                      className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-extrabold flex items-center gap-1.5 shadow-sm transition-all hover:scale-[1.02]"
                    >
                      <Send className="w-4 h-4" />
                      <span>Fulfill & Generate GIN Now</span>
                    </button>
                  )}

                  {selectedDemand.status === 'Fulfilled' && (
                    <span className="text-xs font-bold text-emerald-700 flex items-center gap-1 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
                      <CheckCircle className="w-4 h-4" />
                      <span>Fulfilled to Kitchen</span>
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
