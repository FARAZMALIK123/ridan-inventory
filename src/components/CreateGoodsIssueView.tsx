import React, { useState } from 'react';
import { useInventory } from '../context/InventoryContext';
import { GoodsIssueItem } from '../types';
import { DEPARTMENTS } from '../data/initialData';
import confetti from 'canvas-confetti';
import { 
  Send, 
  ArrowLeft, 
  Plus, 
  Trash2, 
  AlertTriangle, 
  Building2, 
  User, 
  CheckCircle,
  PackageCheck
} from 'lucide-react';

export const CreateGoodsIssueView: React.FC = () => {
  const { items, createGoodsIssue, setActiveTab, currentUser } = useInventory();

  const [department, setDepartment] = useState(DEPARTMENTS[0]);
  const [requestedBy, setRequestedBy] = useState('Chef Rashid (Head Chef)');
  const [issuedBy, setIssuedBy] = useState(currentUser.name || 'Storekeeper Asif');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [purpose, setPurpose] = useState<any>('Daily Production');
  const [notes, setNotes] = useState('Issued for evening shift dining preparation.');

  const [lineItems, setLineItems] = useState<GoodsIssueItem[]>([
    {
      itemId: items[0]?.id || '',
      itemCode: items[0]?.code || '',
      description: items[0]?.description || '',
      quantity: 5,
      unit: items[0]?.unit || 'KG',
      unitCost: items[0]?.unitPrice || 1000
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
        quantity: Math.min(1, item.quantity),
        unit: item.unit,
        unitCost: item.unitPrice
      };
      return updated;
    });
  };

  const handleQtyChange = (index: number, qty: number) => {
    setLineItems(prev => {
      const updated = [...prev];
      updated[index] = {
        ...updated[index],
        quantity: Math.max(0, qty)
      };
      return updated;
    });
  };

  const addLine = () => {
    const availableItem = items.find(i => i.quantity > 0) || items[0];
    if (!availableItem) return;

    setLineItems(prev => [
      ...prev,
      {
        itemId: availableItem.id,
        itemCode: availableItem.code,
        description: availableItem.description,
        quantity: 1,
        unit: availableItem.unit,
        unitCost: availableItem.unitPrice
      }
    ]);
  };

  const removeLine = (index: number) => {
    if (lineItems.length <= 1) {
      alert('Must issue at least one item.');
      return;
    }
    setLineItems(prev => prev.filter((_, idx) => idx !== index));
  };

  const totalCost = lineItems.reduce((sum, item) => sum + (item.quantity * item.unitCost), 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Check stock availability
    for (const line of lineItems) {
      const currentStock = items.find(i => i.id === line.itemId)?.quantity || 0;
      if (line.quantity > currentStock) {
        alert(`Cannot issue ${line.quantity} ${line.unit} of ${line.description}. Only ${currentStock} ${line.unit} available in store!`);
        return;
      }
      if (line.quantity <= 0) {
        alert('Quantity must be greater than 0.');
        return;
      }
    }

    createGoodsIssue({
      department,
      requestedBy: requestedBy.trim(),
      issuedBy: issuedBy.trim(),
      date,
      purpose,
      status: 'Completed',
      notes,
      items: lineItems,
      totalCost
    });

    confetti({
      particleCount: 70,
      spread: 50,
      origin: { y: 0.6 }
    });

    setActiveTab('goodsIssue');
  };

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Top bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setActiveTab('goodsIssue')}
          className="flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-white border border-slate-200 px-3 py-1.5 rounded-xl shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Goods Issue Notes</span>
        </button>
      </div>

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <PackageCheck className="w-6 h-6 text-emerald-600" />
            <span>Create Goods Issue Note (GIN)</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Dispatch items from the main storeroom to kitchen departments. Stock will be deducted in real-time.
          </p>
        </div>

        {/* Metadata */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Receiving Department / Station</label>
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
            <label className="block text-xs font-bold text-slate-700 mb-1">Requested By (Dept Head / Chef)</label>
            <input
              type="text"
              value={requestedBy}
              onChange={(e) => setRequestedBy(e.target.value)}
              placeholder="e.g. Chef Rashid"
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-bold"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Issue Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-bold"
              required
            />
          </div>
        </div>

        {/* Purpose and Issuer */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Issue Purpose / Reason</label>
            <select
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold"
            >
              <option value="Daily Production">Daily Production (Kitchen Prep)</option>
              <option value="Staff Food">Staff Food & Meals</option>
              <option value="Catering Event">Catering Event / Banquet</option>
              <option value="Damage / Spoilage">Damage / Spoilage Disposal</option>
              <option value="General Cleaning">General Cleaning & Sanitation</option>
              <option value="Other">Other Operational Requirement</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Storekeeper / Issuer Name</label>
            <input
              type="text"
              value={issuedBy}
              onChange={(e) => setIssuedBy(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold"
              required
            />
          </div>
        </div>

        {/* Line Items */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">Materials to Dispatch</h3>
            <button
              type="button"
              onClick={addLine}
              className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold rounded-lg border border-emerald-200 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Another Material</span>
            </button>
          </div>

          <div className="space-y-2">
            {lineItems.map((line, idx) => {
              const currentStock = items.find(i => i.id === line.itemId)?.quantity || 0;
              const hasDeficit = line.quantity > currentStock;

              return (
                <div 
                  key={idx} 
                  className={`grid grid-cols-1 md:grid-cols-12 gap-2 p-3 rounded-xl border items-center text-xs ${
                    hasDeficit ? 'bg-red-50/70 border-red-300' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="md:col-span-6">
                    <label className="block text-[10px] font-bold text-slate-500 mb-1 md:hidden">Material</label>
                    <select
                      value={line.itemId}
                      onChange={(e) => handleItemSelect(idx, e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-900"
                    >
                      {items.map(item => (
                        <option key={item.id} value={item.id}>
                          {item.code} - {item.description} (Stock: {item.quantity} {item.unit})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="md:col-span-3">
                    <label className="block text-[10px] font-bold text-slate-500 mb-1 md:hidden">
                      Quantity to Issue ({line.unit})
                    </label>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="number"
                        step="any"
                        min="0.1"
                        max={currentStock}
                        value={line.quantity}
                        onChange={(e) => handleQtyChange(idx, Number(e.target.value))}
                        className={`w-full px-2.5 py-1.5 bg-white border rounded-lg text-xs font-bold ${
                          hasDeficit ? 'border-red-500 text-red-700' : 'border-slate-300 text-slate-900'
                        }`}
                        required
                      />
                      <span className="text-[10px] font-bold text-slate-500">{line.unit}</span>
                    </div>
                    <div className="text-[10px] font-medium text-slate-400 mt-0.5">
                      Available in Store: <strong className="text-slate-700">{currentStock} {line.unit}</strong>
                    </div>
                  </div>

                  <div className="md:col-span-2 text-right">
                    <label className="block text-[10px] font-bold text-slate-500 mb-1 md:hidden">Estimated Cost</label>
                    <span className="font-mono font-bold text-slate-900 text-xs">
                      PKR {(line.quantity * line.unitCost).toLocaleString()}
                    </span>
                  </div>

                  <div className="md:col-span-1 text-right">
                    <button
                      type="button"
                      onClick={() => removeLine(idx)}
                      className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50"
                      title="Remove"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Remarks */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Issuance Notes / Special Instructions</label>
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
            placeholder="e.g. Authorized by Kitchen Head for evening buffet shift..."
          />
        </div>

        {/* Footer actions */}
        <div className="p-4 bg-slate-900 text-white rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-xs text-slate-400">Total Material Cost for Dispatch</div>
            <div className="text-2xl font-black font-mono text-emerald-400">
              PKR {totalCost.toLocaleString()}
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setActiveTab('goodsIssue')}
              className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 sm:flex-none px-6 py-2.5 rounded-xl text-xs font-extrabold bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-md transition-all hover:scale-[1.02]"
            >
              Dispatch & Update Store Stock
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
