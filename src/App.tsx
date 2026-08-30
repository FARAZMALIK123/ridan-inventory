import React from 'react';
import { InventoryProvider, useInventory } from './context/InventoryContext';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { DashboardView } from './components/DashboardView';
import { InventoryView } from './components/InventoryView';
import { VendorBillsView } from './components/VendorBillsView';
import { AddVendorBillView } from './components/AddVendorBillView';
import { GoodsIssueView } from './components/GoodsIssueView';
import { CreateGoodsIssueView } from './components/CreateGoodsIssueView';
import { DemandsView } from './components/DemandsView';
import { CreateDemandView } from './components/CreateDemandView';
import { LedgerView } from './components/LedgerView';
import { ReportsHubView } from './components/ReportsHubView';
import { MasterDataView } from './components/MasterDataView';
import { SettingsView } from './components/SettingsView';

const MainLayout: React.FC = () => {
  const { activeTab } = useInventory();

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans">
      <Header />
      <div className="flex-1 flex overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {activeTab === 'dashboard' && <DashboardView />}
            {activeTab === 'inventory' && <InventoryView />}
            {activeTab === 'vendorBills' && <VendorBillsView />}
            {activeTab === 'addVendorBill' && <AddVendorBillView />}
            {activeTab === 'goodsIssue' && <GoodsIssueView />}
            {activeTab === 'createGoodsIssue' && <CreateGoodsIssueView />}
            {activeTab === 'demands' && <DemandsView />}
            {activeTab === 'createDemand' && <CreateDemandView />}
            {activeTab === 'ledger' && <LedgerView />}
            {activeTab === 'reports' && <ReportsHubView />}
            {activeTab === 'masterData' && <MasterDataView />}
            {activeTab === 'settings' && <SettingsView />}
          </div>
        </main>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <InventoryProvider>
      <MainLayout />
    </InventoryProvider>
  );
}
