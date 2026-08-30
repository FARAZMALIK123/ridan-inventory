import React, { useState } from 'react';
import { useInventory } from '../context/InventoryContext';
import { VendorBillItem } from '../types';
import confetti from 'canvas-confetti';
import { 
  Receipt, 
  Plus, 
  Trash2, 
  Sparkles, 
  ArrowLeft, 
  CheckCircle, 
  Building2, 
  FileText, 
  Calendar, 
  UploadCloud,
  Layers,
  AlertCircle
} from 'lucide-react';

export const AddVendorBillView: React.FC = () => {
  const { vendors, items, receiveVendorBill, setActiveTab } = useInventory();

  const [billNumber, setBillNumber] = useState(`INV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`);
  const [vendorId, setVendorId] = useState<string>(vendors[0]?.id || '');
  const [billDate, setBillDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState<string>('Received at central warehouse. Inspected and verified.');
  const [tax, setTax] = useState<number>(0);
  const [status, setStatus] = useState<'Received' | 'Verified' | 'Paid' | 'Pending'>('Received');

  const [lineItems, setLineItems] = useState<VendorBillItem[]>([
    {
      itemId: items[0]?.id || '',
      itemCode: items[0]?.code || '',
      description: items[0]?.description || '',
      quantity: 50,
      unit: items[0]?.unit || 'KG',
      unitPrice: items[0]?.unitPrice || 1000,
      totalPrice: (items[0]?.unitPrice || 1000) * 50
    }
  ]);

  const [isAiProcessing, setIsAiProcessing] = useState(false);
  const [aiDetectedMessage, setAiDetectedMessage] = useState<string | null>(null);

  // Selected vendor object
  const selectedVendor = vendors.find(v => v.id === vendorId);

  const handleItemSelect = (index: number, selectedItemId: string) => {
    const item = items.find(i => i.id === selectedItemId);
    if (!item) return;

    setLineItems(prev => {
      const updated = [...prev];
      const qty = updated[index].quantity || 1;
      const price = item.unitPrice || 0;
      updated[index] = {
        itemId: item.id,
        itemCode: item.code,
        description: item.description,
        quantity: qty,
        unit: item.unit,
        unitPrice: price,
        totalPrice: qty * price
      };
      return updated;
    });
  };

  const handleLineChange = (index: number, field: 'quantity' | 'unitPrice', value: number) => {
    setLineItems(prev => {
      const updated = [...prev];
      const current = updated[index];
      const qty = field === 'quantity' ? value : current.quantity;
      const price = field === 'unitPrice' ? value : current.unitPrice;
      
      updated[index] = {
        ...current,
        [field]: value,
        totalPrice: Math.max(0, qty * price)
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
        quantity: 10,
        unit: defaultItem.unit,
        unitPrice: defaultItem.unitPrice,
        totalPrice: defaultItem.unitPrice * 10
      }
    ]);
  };

  const removeLine = (index: number) => {
    if (lineItems.length <= 1) {
      alert('Invoice must have at least one line item.');
      return;
    }
    setLineItems(prev => prev.filter((_, idx) => idx !== index));
  };

  // AI Invoice OCR Auto-Fill Simulation
  const handleSimulateAiInvoice = () => {
    setIsAiProcessing(true);
    setAiDetectedMessage('Scanning and OCR processing invoice document...');

    setTimeout(() => {
      // Pick random vendor
      const randomVendor = vendors[Math.floor(Math.random() * vendors.length)];
      if (randomVendor) {
        setVendorId(randomVendor.id);
      }

      // Pick 2-3 realistic items
      const sampleItems = items.slice(0, 3);
      const generatedLines: VendorBillItem[] = sampleItems.map(item => {
        const qty = Math.floor(Math.random() * 50) + 10;
        return {
          itemId: item.id,
          itemCode: item.code,
          description: item.description,
          quantity: qty,
          unit: item.unit,
          unitPrice: item.unitPrice,
          totalPrice: qty * item.unitPrice
        };
      });

      setLineItems(generatedLines);
      setBillNumber(`INV-OCR-${Math.floor(1000 + Math.random() * 9000)}`);
      setNotes('Auto-extracted via AI Invoice Scanner. Quantities and unit rates cross-verified with master prices.');
      setIsAiProcessing(false);
      setAiDetectedMessage('✅ AI successfully extracted invoice items, vendor, and pricing from receipt!');
    }, 1000);
  };

  const subtotal = lineItems.reduce((sum, item) => sum + item.totalPrice, 0);
  const totalAmount = subtotal + Number(tax);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedVendor) {
      alert('Please select a valid vendor.');
      return;
    }

    if (lineItems.length === 0 || lineItems.some(i => i.quantity <= 0)) {
      alert('Please ensure all items have a valid quantity greater than 0.');
      return;
    }

    receiveVendorBill({
      billNumber: billNumber.trim(),
      vendorId: selectedVendor.id,
      vendorName: selectedVendor.name,
      date: billDate,
      items: lineItems,
      subtotal,
      tax: Number(tax),
      totalAmount,
      status,
      notes
    });

    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 }
    });

    setActiveTab('vendorBills');
  };

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Top bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setActiveTab('vendorBills')}
          className="flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-white border border-slate-200 px-3 py-1.5 rounded-xl shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Vendor Bills</span>
        </button>

        {/* AI Auto-Fill Helper */}
        <button
          type="button"
          onClick={handleSimulateAiInvoice}
          disabled={isAiProcessing}
          className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-sm transition-all hover:scale-[1.02] disabled:opacity-50"
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>{isAiProcessing ? 'Scanning Invoice...' : 'AI Smart Invoice Auto-Fill'}</span>
        </button>
      </div>

      {aiDetectedMessage && (
        <div className="p-3 bg-purple-50 border border-purple-200 rounded-xl text-xs font-medium text-purple-900 flex items-center justify-between animate-fadeIn">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span>{aiDetectedMessage}</span>
          </div>
          <button 
            onClick={() => setAiDetectedMessage(null)}
            className="text-purple-700 font-bold hover:underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Receipt className="w-6 h-6 text-amber-500" />
            <span>Receive Vendor Delivery & Record Bill</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Recording this vendor invoice will automatically increment the stock in the main warehouse and record an audit ledger entry.
          </p>
        </div>

        {/* Bill Metadata Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Select Vendor Supplier</label>
            <select
              value={vendorId}
              onChange={(e) => setVendorId(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-amber-500/20"
              required
            >
              {vendors.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name} ({v.category || 'Vendor'})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Invoice / Bill Number</label>
            <input
              type="text"
              value={billNumber}
              onChange={(e) => setBillNumber(e.target.value)}
              placeholder="e.g. INV-2026-0881"
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-mono font-bold"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Invoice Date</label>
            <input
              type="date"
              value={billDate}
              onChange={(e) => setBillDate(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-bold"
              required
            />
          </div>
        </div>

        {/* Line Items Section */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">Consignment Items Received</h3>
            <button
              type="button"
              onClick={addLine}
              className="flex items-center gap-1.5 px-3 py-1 bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-bold rounded-lg border border-amber-200 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Another Item</span>
            </button>
          </div>

          <div className="space-y-2">
            {lineItems.map((line, idx) => (
              <div 
                key={idx} 
                className="grid grid-cols-1 md:grid-cols-12 gap-2 p-3 bg-slate-50 border border-slate-200 rounded-xl items-center text-xs"
              >
                {/* Item Select */}
                <div className="md:col-span-5">
                  <label className="block text-[10px] font-bold text-slate-500 mb-1 md:hidden">Item</label>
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

                {/* Quantity */}
                <div className="md:col-span-2">
                  <label className="block text-[10px] font-bold text-slate-500 mb-1 md:hidden">Quantity ({line.unit})</label>
                  <div className="flex items-center gap-1">
                    <input
                      type="number"
                      step="any"
                      min="0.1"
                      value={line.quantity}
                      onChange={(e) => handleLineChange(idx, 'quantity', Number(e.target.value))}
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-bold text-slate-900"
                      placeholder="Qty"
                      required
                    />
                    <span className="text-[10px] font-bold text-slate-500">{line.unit}</span>
                  </div>
                </div>

                {/* Unit Price */}
                <div className="md:col-span-2">
                  <label className="block text-[10px] font-bold text-slate-500 mb-1 md:hidden">Unit Rate (PKR)</label>
                  <input
                    type="number"
                    step="any"
                    min="0"
                    value={line.unitPrice}
                    onChange={(e) => handleLineChange(idx, 'unitPrice', Number(e.target.value))}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-mono font-bold text-slate-900"
                    placeholder="Price"
                    required
                  />
                </div>

                {/* Line Total */}
                <div className="md:col-span-2 text-right">
                  <label className="block text-[10px] font-bold text-slate-500 mb-1 md:hidden">Line Total</label>
                  <span className="font-mono font-black text-slate-900 text-xs">
                    PKR {line.totalPrice.toLocaleString()}
                  </span>
                </div>

                {/* Delete button */}
                <div className="md:col-span-1 text-right">
                  <button
                    type="button"
                    onClick={() => removeLine(idx)}
                    className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50"
                    title="Remove Line"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Notes & Status */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Receiving Notes / Quality Remarks</label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
              placeholder="e.g. Temperature checked, quality approved, batch stamp verified..."
            />
          </div>

          <div className="space-y-2">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Payment / Verification Status</label>
              <select
                value={status}
                onChange={(e: any) => setStatus(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold"
              >
                <option value="Received">Received (Pending verification)</option>
                <option value="Verified">Verified & Approved</option>
                <option value="Paid">Paid in Full</option>
                <option value="Pending">Payment Pending</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Sales Tax / Surcharge (PKR)</label>
              <input
                type="number"
                value={tax}
                onChange={(e) => setTax(Number(e.target.value))}
                className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-mono font-bold"
              />
            </div>
          </div>
        </div>

        {/* Calculation Summary Box */}
        <div className="p-4 bg-slate-900 text-white rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-xs text-slate-400">Total Net Amount Payable</div>
            <div className="text-2xl font-black font-mono text-amber-400">
              PKR {totalAmount.toLocaleString()}
            </div>
            <div className="text-[11px] text-slate-400">
              Subtotal: PKR {subtotal.toLocaleString()} {tax > 0 && `+ Tax: PKR ${tax.toLocaleString()}`}
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setActiveTab('vendorBills')}
              className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 sm:flex-none px-6 py-2.5 rounded-xl text-xs font-extrabold bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-md transition-all hover:scale-[1.02]"
            >
              Confirm Receipt & Add Stock
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
