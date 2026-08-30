import React, { useState } from 'react';
import { useInventory } from '../context/InventoryContext';
import { DemandItem } from '../types';
import { DEPARTMENTS } from '../data/initialData';
import confetti from 'canvas-confetti';
import { 
  ClipboardList, 
  ArrowLeft, 
  Plus, 
  Trash2, 
  Send, 
  Building2, 
  AlertCircle 
} from 'lucide-react';

export const CreateDemandView: React.FC = () => {
  const { items, createDemand, setActiveTab, currentUser } = useInventory();

  const [department, setDepartment] = useState(currentUser.department || DEPARTMENTS[0]);
  const [requestedBy, setRequestedBy] = useState(currentUser.name || 'Chef');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [priority, setPriority] = useState<'Normal' | 'Urgent' | 'Critical'>('Normal');
  const [notes, setNotes] = useState('');

  const [lineItems, setLineItems] = useState<DemandItem[]>([
    {
      itemId: items[0]?.id || '',
      itemCode: items[0]?.code || '',
      description: items[0]?.description || '',
      requestedQty: 10,
      unit: items[0]?.unit || 'KG'
    }
  ]);

  const handleItemSelect = (index: number, selectedItemId: string) => {
    const item = items.find(i => i.id === selectedItemId);
    if (!item) return;

    setLineItems(prev => {
      const updated = [...prev];
      updated[index] = {
        itemId: item.id,
        itemCode: item.code,
        description: item.description,
        requestedQty: updated[index].requestedQty || 1,
        unit: item.unit
      };
      return updated;
    });
  };

  const handleQtyChange = (index: number, qty: number) => {
    setLineItems(prev => {
      const updated = [...prev];
      updated[index] = {
        ...updated[index],
        requestedQty: Math.max(0.1, qty)
      };
      return updated;
    });
  };

  const addLine = () => {
    const defaultItem = items[0];
    if (!defaultItem) return;
    setLineItems(prev => [
      ...prev,
      {
        itemId: defaultItem.id,
        itemCode: defaultItem.code,
        description: defaultItem.description,
        requestedQty: 5,
        unit: defaultItem.unit
      }
    ]);
  };

  const removeLine = (index: number) => {
    if (lineItems.length <= 1) {
      alert('Requisition must have at least one line item.');
      return;
    }
    setLineItems(prev => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (lineItems.length === 0 || lineItems.some(i => i.requestedQty <= 0)) {
      alert('Please specify valid requested quantities.');
      return;
    }

    createDemand({
      department,
      requestedBy: requestedBy.trim(),
      date,
      priority,
      status: 'Pending',
      notes,
      items: lineItems
    });

    confetti({
      particleCount: 60,
      spread: 50,
      origin: { y: 0.6 }
    });

    setActiveTab('demands');
  };

  return (
    <div className="space-y-6 pb-12 max-w-4xl mx-auto">
      {/* Top bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setActiveTab('demands')}
          className="flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-white border border-slate-200 px-3 py-1.5 rounded-xl shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Demands</span>
        </button>
      </div>

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <ClipboardList className="w-6 h-6 text-blue-600" />
            <span>Create Department Material Requisition</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Submit a requisition to storekeeper/manager for stock transfer to your kitchen station.
          </p>
        </div>

        {/* Metadata */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Your Department / Section</label>
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-900"
              required
            >
              {DEPARTMENTS.map(d => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Chef / Requester Name</label>
            <input
              type="text"
              value={requestedBy}
              onChange={(e) => setRequestedBy(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-bold"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Priority Level</label>
            <select
              value={priority}
              onChange={(e: any) => setPriority(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-900"
            >
              <option value="Normal">Normal (Next shift prep)</option>
              <option value="Urgent">Urgent (Immediate prep)</option>
              <option value="Critical">Critical (Out of stock at station)</option>
            </select>
          </div>
        </div>

        {/* Requested Line Items */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">Requested Items</h3>
            <button
              type="button"
              onClick={addLine}
              className="flex items-center gap-1.5 px-3 py-1 bg-blue-50 hover:bg-blue-100 text-blue-800 text-xs font-bold rounded-lg border border-blue-200 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Item</span>
            </button>
          </div>

          <div className="space-y-2">
            {lineItems.map((line, idx) => (
              <div 
                key={idx} 
                className="grid grid-cols-1 md:grid-cols-12 gap-2 p-3 bg-slate-50 border border-slate-200 rounded-xl items-center text-xs"
              >
                <div className="md:col-span-8">
                  <label className="block text-[10px] font-bold text-slate-500 mb-1 md:hidden">Material</label>
                  <select
                    value={line.itemId}
                    onChange={(e) => handleItemSelect(idx, e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-900"
                  >
                    {items.map(item => (
                      <option key={item.id} value={item.id}>
                        {item.code} - {item.description} ({item.unit})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-3">
                  <label className="block text-[10px] font-bold text-slate-500 mb-1 md:hidden">Requested Qty</label>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="number"
                      step="any"
                      min="0.1"
                      value={line.requestedQty}
                      onChange={(e) => handleQtyChange(idx, Number(e.target.value))}
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-bold text-slate-900"
                      required
                    />
                    <span className="text-[10px] font-bold text-slate-500">{line.unit}</span>
                  </div>
                </div>

                <div className="md:col-span-1 text-right">
                  <button
                    type="button"
                    onClick={() => removeLine(idx)}
                    className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Reason / Order Remarks</label>
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
            placeholder="e.g. Special menu orders, weekend banquet prep..."
          />
        </div>

        {/* Submit */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setActiveTab('demands')}
            className="px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white shadow-md transition-all hover:scale-[1.02]"
          >
            Submit Demand Requisition
          </button>
        </div>
      </form>
    </div>
  );
};
