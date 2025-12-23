
import React from 'react';
import { TabType } from '../types';

interface SidebarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: TabType.DASHBOARD, label: 'Dashboard', icon: 'fa-house' },
    { id: TabType.EXPLORER, label: 'Channel Explorer', icon: 'fa-magnifying-glass-chart' },
    { id: TabType.SHORTS_EXPLORER, label: 'Shorts Explorer', icon: 'fa-bolt-lightning' },
    { id: TabType.SIMILAR, label: 'Similar Channels', icon: 'fa-people-group' },
  ];

  return (
    <aside className="w-64 glass-panel h-screen fixed left-0 top-0 flex flex-col p-6 z-10">
      <div className="flex items-center gap-3 mb-12">
        <div className="youtube-bg p-2 rounded-xl text-white">
          <i className="fa-brands fa-youtube text-2xl"></i>
        </div>
        <h1 className="text-2xl font-bold tracking-tight">shorts<span className="text-red-500">Hunter</span></h1>
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 ${
              activeTab === item.id 
                ? 'bg-red-500/10 text-red-500 font-semibold' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <i className={`fa-solid ${item.icon} text-lg w-6`}></i>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-slate-800 text-center">
        <p className="text-[10px] text-slate-600 uppercase font-bold tracking-widest">v1.1.0 Stable</p>
      </div>
    </aside>
  );
};

export default Sidebar;
