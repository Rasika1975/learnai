// src/components/Sidebar.jsx
import React, { useState } from 'react';
import { LogOut, ChevronLeft, ChevronRight, Brain } from 'lucide-react';

const Sidebar = ({ title = "Dashboard", menuItems = [], activeTab, onTabChange, onLogout }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div 
      className={`bg-slate-900 border-r border-slate-800 transition-all duration-300 h-screen sticky top-0 flex flex-col flex-shrink-0 ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Header */}
      <div className="p-4 h-16 border-b border-slate-800 flex items-center justify-between relative">
        <div className={`flex items-center gap-3 ${isCollapsed ? 'justify-center w-full' : ''}`}>
          {/* Logo Icon */}
          <div className="w-8 h-8 bg-cyan-500/20 rounded-lg flex items-center justify-center text-cyan-400 flex-shrink-0">
            <Brain size={20} />
          </div>
          {!isCollapsed && <span className="font-bold text-white truncate">{title}</span>}
        </div>
        
        {/* Collapse Toggle Button */}
        {!isCollapsed && (
          <button 
            onClick={() => setIsCollapsed(true)} 
            className="text-slate-400 hover:text-white transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
        )}
        {isCollapsed && (
           <button 
             onClick={() => setIsCollapsed(false)}
             className="absolute top-4 right-0 left-0 mx-auto w-8 h-8 flex items-center justify-center text-slate-400 hover:text-white"
           >
               <ChevronRight size={20} />
           </button>
        )}
      </div>
      
      {/* Navigation Items */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-2 overflow-x-hidden">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all ${
                activeTab === item.id 
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              } ${isCollapsed ? 'justify-center' : ''}`}
              title={isCollapsed ? item.label : ''}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {!isCollapsed && <span className="whitespace-nowrap">{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {/* Footer / Logout */}
      <div className="p-4 border-t border-slate-800">
        <button 
          onClick={onLogout}
          className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-red-400 hover:bg-red-900/20 transition-all ${isCollapsed ? 'justify-center' : ''}`}
          title="Logout"
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {!isCollapsed && <span className="whitespace-nowrap">Logout</span>}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
