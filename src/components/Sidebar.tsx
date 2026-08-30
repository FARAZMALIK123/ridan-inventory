import React from 'react';
import { useInventory } from '../context/InventoryContext';
import { ActiveTab } from '../types';
import { 
  LayoutDashboard, 
  Package, 
  Receipt, 
  FilePlus, 
  ArrowUpRight, 
  ArrowDownLeft, 
  ClipboardList, 
  Send, 
  BookOpen, 
  BarChart3, 
  Database, 
  Settings,
  Sparkles,
  Layers
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, currentUser, demands, items, vendorBills } = useInventory();

  const isManager = currentUser.role === 'Manager';
  const pendingDemandsCount = demands.filter(d => d.status === 'Pending').length;
  const lowStockCount = items.filter(i => i.quantity <= i.minQuantity).length;

  const navSections = isManager ? [
    {
      label: 'OVERVIEW',
      items: [
        { id: 'dashboard' as ActiveTab, label: 'Dashboard', icon: LayoutDashboard },
        { id: 'reports' as ActiveTab, label: 'Reports & Intelligence', icon: BarChart3 },
      ]
    },
    {
      label: 'STOCK & MOVEMENT',
      items: [
        { id: 'inventory' as ActiveTab, label: 'Main Store Inventory', icon: Package, badge: lowStockCount > 0 ? lowStockCount : undefined, badgeColor: 'bg-red-500 text-white' },
        { id: 'goodsIssue' as ActiveTab, label: 'Goods Issue Notes (GIN)', icon: ArrowUpRight },
        { id: 'createGoodsIssue' as ActiveTab, label: 'Create Goods Issue', icon: Send },
        { id: 'ledger' as ActiveTab, label: 'Transaction Ledger', icon: BookOpen },
      ]
    },
    {
      label: 'PURCHASING & DEMANDS',
      items: [
        { id: 'vendorBills' as ActiveTab, label: 'Vendor Bills & Invoices', icon: Receipt },
        { id: 'addVendorBill' as ActiveTab, label: 'Receive Stock (AI Bill)', icon: FilePlus, highlight: true },
        { id: 'demands' as ActiveTab, label: 'Department Demands', icon: ClipboardList, badge: pendingDemandsCount > 0 ? pendingDemandsCount : undefined, badgeColor: 'bg-amber-500 text-white' },
      ]
    },
    {
      label: 'SYSTEM CONFIG',
      items: [
        { id: 'masterData' as ActiveTab, label: 'Master Data Setup', icon: Database },
        { id: 'settings' as ActiveTab, label: 'Settings', icon: Settings },
      ]
    }
  ] : [
    {
      label: 'DEPARTMENT PORTAL',
      items: [
        { id: 'createDemand' as ActiveTab, label: 'Create New Demand', icon: Send, highlight: true },
        { id: 'demands' as ActiveTab, label: 'My Department Demands', icon: ClipboardList },
        { id: 'inventory' as ActiveTab, label: 'View Stock Catalog', icon: Package },
      ]
    }
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col shrink-0 min-h-[calc(100vh-4rem)] border-r border-slate-800">
      {/* Active Role Indicator */}
      <div className="p-4 border-b border-slate-800/80 bg-slate-950/40">
        <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
          Active Workspace
        </div>
        <div className="flex items-center justify-between">
          <div className="font-bold text-white text-sm truncate">
            {isManager ? 'Store Operations HQ' : 'Department Portal'}
          </div>
          <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md ${
            isManager ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
          }`}>
            {currentUser.role}
          </span>
        </div>
      </div>

      {/* Nav List */}
      <div className="flex-1 py-4 px-3 space-y-6 overflow-y-auto">
        {navSections.map((section, idx) => (
          <div key={idx} className="space-y-1">
            <div className="px-3 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
              {section.label}
            </div>
            {section.items.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-amber-500 text-white font-semibold shadow-xs shadow-amber-500/20'
                      : item.highlight
                      ? 'text-amber-300 hover:bg-slate-800 hover:text-white border border-amber-500/30 bg-amber-500/10'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : item.highlight ? 'text-amber-400' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>

                  {item.badge !== undefined && (
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${item.badgeColor || 'bg-slate-700 text-white'}`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Footer Info */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/60 text-xs text-slate-400 space-y-1">
        <div className="flex justify-between items-center text-[11px] font-medium text-slate-400">
          <span>Synced Items</span>
          <span className="text-white font-semibold">{items.length} SKUs</span>
        </div>
        <div className="flex justify-between items-center text-[11px] font-medium text-slate-400">
          <span>Active Bills</span>
          <span className="text-white font-semibold">{vendorBills.length}</span>
        </div>
      </div>
    </aside>
  );
};
