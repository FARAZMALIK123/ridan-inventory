import React from 'react';
import { useInventory } from '../context/InventoryContext';
import { 
  Settings, 
  User, 
  ShieldCheck, 
  RotateCcw, 
  Database, 
  Cloud, 
  Building2, 
  CheckCircle2,
  FileSpreadsheet
} from 'lucide-react';

export const SettingsView: React.FC = () => {
  const { currentUser, setUserRole, resetAllData, items, vendors, vendorBills, goodsIssues, demands, exportDataToExcel } = useInventory();

  return (
    <div className="space-y-6 pb-12 max-w-4xl">
      <div>
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">System & Account Settings</h2>
        <p className="text-sm text-slate-500">
          Manage system preferences, role permissions, cloud storage status, and inventory data backups.
        </p>
      </div>

      {/* User Profile Card */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
          <User className="w-5 h-5 text-amber-500" />
          <span>Operator Profile & Role Assignment</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <span className="text-slate-400 font-medium">Logged In User:</span>
            <div className="font-bold text-slate-900 text-sm mt-0.5">{currentUser.name}</div>
            <div className="text-slate-500">{currentUser.email}</div>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <span className="text-slate-400 font-medium">Active Department:</span>
            <div className="font-bold text-slate-900 text-sm mt-0.5">{currentUser.department || 'Management'}</div>
            <div className="text-emerald-600 font-bold mt-0.5 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              Role: {currentUser.role}
            </div>
          </div>
        </div>

        <div className="pt-2">
          <label className="block text-xs font-bold text-slate-700 mb-2">Switch Operational Workspace Mode:</label>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setUserRole('Manager')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                currentUser.role === 'Manager'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Manager Mode (Full Stock, Purchasing, Approvals & Setup)
            </button>
            <button
              onClick={() => setUserRole('DeptHead')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                currentUser.role === 'DeptHead'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Department / Chef Mode (Create & View Requisitions)
            </button>
          </div>
        </div>
      </div>

      {/* Cloud & Persistence Status */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
          <Cloud className="w-5 h-5 text-blue-500" />
          <span>Storage & Offline Synchronization</span>
        </h3>

        <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-900 flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <div className="font-bold text-emerald-950">Local & Offline Persistent Storage Active</div>
            <div className="text-emerald-800 mt-0.5">
              All inventory modifications, goods issue vouchers, vendor invoices, and demand logs are saved locally and persist across browser reloads.
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <div className="text-xl font-black text-slate-900 font-mono">{items.length}</div>
            <div className="text-[11px] text-slate-500 font-medium">SKU Items</div>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <div className="text-xl font-black text-slate-900 font-mono">{vendors.length}</div>
            <div className="text-[11px] text-slate-500 font-medium">Vendors</div>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <div className="text-xl font-black text-slate-900 font-mono">{vendorBills.length}</div>
            <div className="text-[11px] text-slate-500 font-medium">Invoices</div>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <div className="text-xl font-black text-slate-900 font-mono">{goodsIssues.length}</div>
            <div className="text-[11px] text-slate-500 font-medium">GIN Notes</div>
          </div>
        </div>
      </div>

      {/* Backup & Factory Reset */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
          <RotateCcw className="w-5 h-5 text-red-500" />
          <span>Data Maintenance & Backup</span>
        </h3>

        <p className="text-xs text-slate-500">
          Download complete database backups in Excel format or restore all data back to the default seed from items_raw and vendors_raw.
        </p>

        <div className="flex items-center gap-3 pt-2 flex-wrap">
          <button
            onClick={() => exportDataToExcel('inventory')}
            className="flex items-center gap-2 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold shadow-xs"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
            <span>Download All Data Excel</span>
          </button>

          <button
            onClick={resetAllData}
            className="flex items-center gap-2 px-4 py-2.5 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 rounded-xl text-xs font-bold transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset to Factory Default Data</span>
          </button>
        </div>
      </div>
    </div>
  );
};
