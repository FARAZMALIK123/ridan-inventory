import React, { useState } from 'react';
import { useInventory } from '../context/InventoryContext';
import { InventoryItem } from '../types';
import { MATERIAL_TYPES } from '../data/initialData';
import { 
  Search, 
  Filter, 
  Plus, 
  FileSpreadsheet, 
  AlertTriangle, 
  CheckCircle2, 
  SlidersHorizontal, 
  Edit3, 
  Trash2, 
  ArrowUpDown,
  Layers,
  MapPin,
  RefreshCw
} from 'lucide-react';

export const InventoryView: React.FC = () => {
  const { items, updateItem, deleteItem, addItem, adjustStock, exportDataToExcel, currentUser } = useInventory();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<'ALL' | 'FOOD' | 'NON-FOOD'>('ALL');
  const [selectedType, setSelectedType] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'LOW' | 'IN_STOCK' | 'OUT'>('ALL');
  
  // Modals state
  const [adjustingItem, setAdjustingItem] = useState<InventoryItem | null>(null);
  const [newAdjustQty, setNewAdjustQty] = useState<number>(0);
  const [adjustReason, setAdjustReason] = useState<string>('');

  const [isAddingItem, setIsAddingItem] = useState(false);
  const [newItemData, setNewItemData] = useState({
    code: '',
    description: '',
    materialType: 'FOOD STUFF',
    materialGroup: 'FOOD' as 'FOOD' | 'NON-FOOD',
    unit: 'KG',
    quantity: 0,
    minQuantity: 10,
    unitPrice: 0,
    location: 'Main Store'
  });

  const isManager = currentUser.role === 'Manager';

  // Filtered items
  const filteredItems = items.filter(item => {
    const matchesSearch = 
      item.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.materialType.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesGroup = selectedGroup === 'ALL' || item.materialGroup === selectedGroup;
    const matchesType = selectedType === 'ALL' || item.materialType === selectedType;

    let matchesStatus = true;
    if (statusFilter === 'LOW') {
      matchesStatus = item.quantity > 0 && item.quantity <= item.minQuantity;
    } else if (statusFilter === 'OUT') {
      matchesStatus = item.quantity <= 0;
    } else if (statusFilter === 'IN_STOCK') {
      matchesStatus = item.quantity > item.minQuantity;
    }

    return matchesSearch && matchesGroup && matchesType && matchesStatus;
  });

  const handleOpenAdjust = (item: InventoryItem) => {
    setAdjustingItem(item);
    setNewAdjustQty(item.quantity);
    setAdjustReason('Physical stock audit count');
  };

  const handleSaveAdjust = (e: React.FormEvent) => {
    e.preventDefault();
    if (adjustingItem) {
      adjustStock(adjustingItem.id, Number(newAdjustQty), adjustReason);
      setAdjustingItem(null);
    }
  };

  const handleCreateItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemData.code || !newItemData.description) {
      alert('Please fill out Item Code and Description');
      return;
    }

    addItem({
      code: newItemData.code.trim(),
      description: newItemData.description.trim(),
      materialType: newItemData.materialType,
      materialGroup: newItemData.materialGroup,
      unit: newItemData.unit.trim().toUpperCase(),
      quantity: Number(newItemData.quantity),
      minQuantity: Number(newItemData.minQuantity),
      unitPrice: Number(newItemData.unitPrice),
      location: newItemData.location
    });

    setIsAddingItem(false);
    setNewItemData({
      code: '',
      description: '',
      materialType: 'FOOD STUFF',
      materialGroup: 'FOOD',
      unit: 'KG',
      quantity: 0,
      minQuantity: 10,
      unitPrice: 0,
      location: 'Main Store'
    });
  };

  const totalFilteredValue = filteredItems.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);

  return (
    <div className="space-y-6 pb-12">
      {/* Header with Title & Action Buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Main Store Inventory Catalog</h2>
          <p className="text-sm text-slate-500">
            Real-time tracking of food ingredients, dry goods, meat, packaging, and cleaning supplies.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => exportDataToExcel('inventory')}
            className="flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-xl font-semibold text-sm shadow-xs transition-all"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
            <span>Export Master XLSX</span>
          </button>

          {isManager && (
            <button
              onClick={() => setIsAddingItem(true)}
              className="flex items-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold text-sm shadow-sm transition-all hover:scale-[1.01]"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Material</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-3">
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by code (e.g. 0501010879), item name, or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
            />
          </div>

          {/* Material Group Pills */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 shrink-0">
            {(['ALL', 'FOOD', 'NON-FOOD'] as const).map((group) => (
              <button
                key={group}
                onClick={() => setSelectedGroup(group)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                  selectedGroup === group
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {group === 'ALL' ? 'All Groups' : group}
              </button>
            ))}
          </div>

          {/* Stock Status Selector */}
          <select
            value={statusFilter}
            onChange={(e: any) => setStatusFilter(e.target.value)}
            className="px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-hidden focus:ring-2 focus:ring-amber-500/20"
          >
            <option value="ALL">All Stock Statuses</option>
            <option value="LOW">⚠️ Low Stock Alerts Only</option>
            <option value="IN_STOCK">✅ Healthy Buffer Only</option>
            <option value="OUT">❌ Zero / Out of Stock</option>
          </select>
        </div>

        {/* Material Type Pills Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto pt-2 pb-1 text-xs">
          <span className="text-slate-400 font-semibold uppercase text-[10px] pr-1">Category:</span>
          {MATERIAL_TYPES.map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-2.5 py-1 rounded-lg font-medium whitespace-nowrap transition-all ${
                selectedType === type
                  ? 'bg-slate-800 text-white font-bold'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Summary stats of current filtered list */}
      <div className="flex items-center justify-between text-xs text-slate-500 px-1">
        <div>
          Showing <span className="font-bold text-slate-900">{filteredItems.length}</span> of {items.length} items
        </div>
        <div className="font-semibold">
          Filtered Stock Valuation: <span className="font-bold text-slate-900">PKR {totalFilteredValue.toLocaleString()}</span>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-bold uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Item Code</th>
                <th className="py-3 px-4">Description & Type</th>
                <th className="py-3 px-4">Group</th>
                <th className="py-3 px-4 text-center">Unit</th>
                <th className="py-3 px-4 text-right">Unit Price</th>
                <th className="py-3 px-4 text-right">In Stock</th>
                <th className="py-3 px-4 text-right">Min Stock</th>
                <th className="py-3 px-4 text-right">Total Valuation</th>
                <th className="py-3 px-4 text-center">Status</th>
                {isManager && <th className="py-3 px-4 text-center">Actions</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredItems.length === 0 ? (
                <tr>
                  <td colSpan={10} className="py-12 text-center text-slate-400">
                    <Layers className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                    <p className="font-semibold text-slate-600">No inventory items matched your filter.</p>
                    <p className="text-xs">Try clearing your search query or status filter.</p>
                  </td>
                </tr>
              ) : (
                filteredItems.map((item) => {
                  const isLow = item.quantity <= item.minQuantity && item.quantity > 0;
                  const isOut = item.quantity <= 0;
                  const itemValuation = item.quantity * item.unitPrice;

                  return (
                    <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3.5 px-4 font-mono font-bold text-slate-900">
                        {item.code}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-slate-900 text-sm leading-tight">
                          {item.description}
                        </div>
                        <div className="flex items-center gap-2 mt-0.5 text-[11px] text-slate-400">
                          <span>{item.materialType}</span>
                          {item.location && (
                            <>
                              <span>•</span>
                              <span className="flex items-center gap-0.5 text-slate-500">
                                <MapPin className="w-3 h-3 text-slate-400" /> {item.location}
                              </span>
                            </>
                          )}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className={`px-2 py-0.5 rounded-md font-bold text-[10px] ${
                          item.materialGroup === 'FOOD'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}>
                          {item.materialGroup}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-bold text-[11px]">
                          {item.unit}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-semibold text-slate-700">
                        PKR {item.unitPrice.toLocaleString()}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <span className={`font-mono text-sm font-black ${
                          isOut ? 'text-red-700 font-black' : isLow ? 'text-red-600 font-bold' : 'text-slate-900'
                        }`}>
                          {item.quantity}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-slate-500">
                        {item.minQuantity}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-bold text-slate-900">
                        PKR {itemValuation.toLocaleString()}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        {isOut ? (
                          <span className="px-2 py-0.5 rounded-full bg-red-100 text-red-800 text-[10px] font-extrabold">
                            OUT OF STOCK
                          </span>
                        ) : isLow ? (
                          <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-extrabold flex items-center justify-center gap-1">
                            <AlertTriangle className="w-3 h-3 text-amber-600" />
                            LOW STOCK
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                            OK
                          </span>
                        )}
                      </td>
                      {isManager && (
                        <td className="py-3.5 px-4 text-center">
                          <div className="flex items-center justify-center gap-1">
                            <button
                              onClick={() => handleOpenAdjust(item)}
                              className="p-1.5 rounded-lg text-slate-500 hover:text-amber-600 hover:bg-amber-50 transition-colors"
                              title="Quick Stock Adjustment"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => {
                                if (window.confirm(`Delete item ${item.description}?`)) {
                                  deleteItem(item.id);
                                }
                              }}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                              title="Delete Item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      )}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stock Adjustment Modal */}
      {adjustingItem && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 border border-slate-200">
            <h3 className="text-lg font-black text-slate-900">Stock Count Adjustment</h3>
            <p className="text-xs text-slate-500 mt-1">
              Adjust physical quantity for <span className="font-bold text-slate-800">{adjustingItem.description}</span> ({adjustingItem.code}).
            </p>

            <form onSubmit={handleSaveAdjust} className="mt-4 space-y-4">
              <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs">
                <div>
                  <span className="text-slate-400">Current Recorded Stock:</span>
                  <div className="font-black text-slate-900 text-base">{adjustingItem.quantity} {adjustingItem.unit}</div>
                </div>
                <div>
                  <span className="text-slate-400">Unit Price:</span>
                  <div className="font-bold text-slate-700 text-base">PKR {adjustingItem.unitPrice}</div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  New Actual Count ({adjustingItem.unit})
                </label>
                <input
                  type="number"
                  step="any"
                  value={newAdjustQty}
                  onChange={(e) => setNewAdjustQty(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-base font-bold focus:ring-2 focus:ring-amber-500 focus:outline-hidden"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Reason for Adjustment / Audit Note
                </label>
                <input
                  type="text"
                  value={adjustReason}
                  onChange={(e) => setAdjustReason(e.target.value)}
                  placeholder="e.g. Monthly stock audit reconciliation, damaged stock discarded..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-amber-500 focus:outline-hidden"
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAdjustingItem(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-600 text-white shadow-xs"
                >
                  Save & Log Adjustment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add New Item Modal */}
      {isAddingItem && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full p-6 border border-slate-200 max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-black text-slate-900">Add New Inventory Material</h3>
            <p className="text-xs text-slate-500 mt-1">
              Register a new food ingredient, meat, spice, packaging, or cleaning item.
            </p>

            <form onSubmit={handleCreateItem} className="mt-4 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Material Code</label>
                  <input
                    type="text"
                    value={newItemData.code}
                    onChange={(e) => setNewItemData({ ...newItemData, code: e.target.value })}
                    placeholder="e.g. 0501010999"
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-mono font-bold"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Material Group</label>
                  <select
                    value={newItemData.materialGroup}
                    onChange={(e: any) => setNewItemData({ ...newItemData, materialGroup: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-bold"
                  >
                    <option value="FOOD">FOOD</option>
                    <option value="NON-FOOD">NON-FOOD</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Item Description</label>
                <input
                  type="text"
                  value={newItemData.description}
                  onChange={(e) => setNewItemData({ ...newItemData, description: e.target.value })}
                  placeholder="e.g. (CHILLEEZ) SEEKH KABAB - FOOD STUFF"
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-medium"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Material Type</label>
                  <input
                    type="text"
                    value={newItemData.materialType}
                    onChange={(e) => setNewItemData({ ...newItemData, materialType: e.target.value })}
                    placeholder="e.g. MEAT, SPICES, PACKAGING"
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Unit of Measure</label>
                  <input
                    type="text"
                    value={newItemData.unit}
                    onChange={(e) => setNewItemData({ ...newItemData, unit: e.target.value })}
                    placeholder="KG, PCS, BOX, PKT, LTR"
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-bold uppercase"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Initial Stock</label>
                  <input
                    type="number"
                    value={newItemData.quantity}
                    onChange={(e) => setNewItemData({ ...newItemData, quantity: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Min Buffer</label>
                  <input
                    type="number"
                    value={newItemData.minQuantity}
                    onChange={(e) => setNewItemData({ ...newItemData, minQuantity: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Unit Price (PKR)</label>
                  <input
                    type="number"
                    value={newItemData.unitPrice}
                    onChange={(e) => setNewItemData({ ...newItemData, unitPrice: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Warehouse Storage Location</label>
                <input
                  type="text"
                  value={newItemData.location}
                  onChange={(e) => setNewItemData({ ...newItemData, location: e.target.value })}
                  placeholder="e.g. Deep Freezer 1, Spice Vault B-2, Dry Store R-04"
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddingItem(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-600 text-white shadow-xs"
                >
                  Create Material
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
