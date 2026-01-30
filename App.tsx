
import React, { useState } from 'react';
import { HashRouter as Router } from 'react-router-dom';
import { Package, Monitor, BarChart3, Settings, ShoppingBag } from 'lucide-react';

import ProductsSection from './components/ProductsSection';
import POSSection from './components/POSSection';
import ReportsSection from './components/ReportsSection';
import SettingsSection from './components/SettingsSection';

type Tab = 'PRODUCTS' | 'POS' | 'REPORTS' | 'SETTINGS';

const App = () => {
  const [activeTab, setActiveTab] = useState<Tab>('POS');

  const navItems = [
    { id: 'POS', label: 'PDV', icon: Monitor },
    { id: 'PRODUCTS', label: 'Produtos', icon: Package },
    { id: 'REPORTS', label: 'Relatórios', icon: BarChart3 },
    { id: 'SETTINGS', label: 'Ajustes', icon: Settings },
  ];

  return (
    <Router>
      <div className="flex h-screen bg-background overflow-hidden font-sans text-text-main">
        {/* Sidebar */}
        <aside className="w-20 lg:w-64 bg-white border-r border-border flex flex-col z-20">
          <div className="h-20 flex items-center justify-center lg:justify-start lg:px-8">
             <div className="bg-primary/10 p-2 rounded-xl">
                <ShoppingBag className="text-primary" size={24} />
             </div>
             <span className="ml-3 font-bold text-xl hidden lg:block text-text-main tracking-tight">Anani PDV</span>
          </div>

          <nav className="flex-1 py-6 space-y-2 px-3">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as Tab)}
                className={`w-full flex items-center px-3 lg:px-4 py-3.5 rounded-2xl transition-all duration-200 group relative
                  ${activeTab === item.id 
                    ? 'bg-primary text-white shadow-md shadow-primary/25' 
                    : 'text-text-secondary hover:bg-gray-50 hover:text-text-main'
                  }`}
              >
                <item.icon size={20} strokeWidth={activeTab === item.id ? 2.5 : 2} />
                <span className={`ml-3 hidden lg:block text-sm ${activeTab === item.id ? 'font-bold' : 'font-medium'}`}>{item.label}</span>
                
                {/* Tooltip for mobile */}
                <div className="lg:hidden absolute left-14 bg-gray-800 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none">
                  {item.label}
                </div>
              </button>
            ))}
          </nav>
          
          <div className="p-6 border-t border-border">
             <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center text-primary font-bold text-sm border border-white shadow-sm">
                   AD
                </div>
                <div className="hidden lg:block">
                   <p className="font-bold text-sm text-text-main">Admin</p>
                   <p className="text-xs text-text-secondary">Loja Matriz</p>
                </div>
             </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col h-screen overflow-hidden bg-background relative">
          {/* Topbar (Mobile/Tablet visual adjustments mostly) */}
          <header className="h-20 bg-background/80 backdrop-blur-sm flex items-center justify-between px-6 z-10 sticky top-0">
             <div>
                 <h1 className="text-2xl font-bold text-text-main tracking-tight">
                   {navItems.find(i => i.id === activeTab)?.label}
                 </h1>
             </div>
             <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold border border-green-200">
                    Sistema Online
                </span>
             </div>
          </header>

          <div className="flex-1 overflow-auto px-6 pb-6 pt-2">
             <div className="max-w-[1600px] mx-auto h-full">
                {activeTab === 'PRODUCTS' && <ProductsSection />}
                {activeTab === 'POS' && <POSSection />}
                {activeTab === 'REPORTS' && <ReportsSection />}
                {activeTab === 'SETTINGS' && <SettingsSection />}
             </div>
          </div>
        </main>
      </div>
    </Router>
  );
};

export default App;
