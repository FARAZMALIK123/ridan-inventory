import React from 'react';
import { useInventory } from '../context/InventoryContext';
import { 
  Building2, 
  Bell, 
  ShieldCheck, 
  User, 
  ChevronDown, 
  AlertTriangle,
  RefreshCw,
  Sparkles
} from 'lucide-react';

export const Header: React.FC = () => {
  const { currentUser, setUserRole, items, demands, resetAllData, setActiveTab } = useInventory();
  
  const lowStockCount = items.filter(i => i.quantity <= i.minQuantity).length;
  const pendingDemandsCount = demands.filter(d => d.status === 'Pending').length;

  return (
    <header className="h-16 bg-white border-b border-slate-200 sticky top-0 z-30 px-4 lg:px-8 flex items-center justify-between shadow-xs">
      {/* Left: Brand / Branch info */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-600 to-amber-500 flex items-center justify-center text-white font-black text-xl shadow-xs shadow-amber-200">
          R
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-bold text-slate-900 text-lg leading-none tracking-tight">RIDAN INVENTORY</h1>
            <span className="bg-amber-100 text-amber-800 text-xs font-semibold px-2 py-0.5 rounded-full">
              Enterprise v2.4
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium flex items-center gap-1 mt-0.5">
            <Building2 className="w-3 h-3 text-slate-400" />
            Central Distribution Hub & Restaurant Main Store
          </p>
        </div>
      </div>

      {/* Right: Quick actions, notifications, role switcher, profile */}
      <div className="flex items-center gap-3">
        {/* Quick alerts */}
        {lowStockCount > 0 && (
          <button 
            onClick={() => setActiveTab('inventory')}
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-red-50 text-red-700 text-xs font-semibold hover:bg-red-100 transition-colors border border-red-200/60"
            title={`${lowStockCount} items below minimum stock threshold`}
          >
            <AlertTriangle className="w-3.5 h-3.5 text-red-600" />
            <span>{lowStockCount} Low Stock</span>
          </button>
        )}

        {pendingDemandsCount > 0 && (
          <button 
            onClick={() => setActiveTab('demands')}
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-blue-50 text-blue-700 text-xs font-semibold hover:bg-blue-100 transition-colors border border-blue-200/60"
            title={`${pendingDemandsCount} requisitions pending approval`}
          >
            <Bell className="w-3.5 h-3.5 text-blue-600" />
            <span>{pendingDemandsCount} Demands</span>
          </button>
        )}

        {/* Role Switcher Pill */}
        <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
          <button
            onClick={() => setUserRole('Manager')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
              currentUser.role === 'Manager'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Manager (Full Admin)
          </button>
          <button
            onClick={() => setUserRole('DeptHead')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
              currentUser.role === 'DeptHead'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Kitchen / Dept Head
          </button>
        </div>

        {/* Profile Card */}
        <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
          <div className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center font-bold text-xs">
            {currentUser.name.charAt(0)}
          </div>
          <div className="hidden md:block text-left">
            <div className="text-xs font-bold text-slate-900 leading-tight">{currentUser.name}</div>
            <div className="text-[10px] font-medium text-emerald-600 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              {currentUser.role === 'Manager' ? 'General Manager' : 'Kitchen Head'}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
