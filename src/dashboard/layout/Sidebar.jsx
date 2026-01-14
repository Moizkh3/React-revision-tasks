import React from 'react';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ activeTab, setActiveTab }) => {
    const { logout } = useAuth();

    const menuItems = [
        { id: 'stats', label: 'Dashboard', icon: '📊' },
        { id: 'profile', label: 'Settings', icon: '⚙️' },
    ];

    return (
        <div className="w-64 bg-white border-r border-slate-100 flex flex-col min-h-[500px] rounded-l-3xl">
            <div className="p-8">
                <h1 className="text-xl font-bold tracking-tight text-slate-800 flex items-center gap-2.5">
                    <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white text-xs font-black shadow-lg shadow-indigo-200">
                        D
                    </div>
                    Dashy
                </h1>
            </div>

            <nav className="flex-1 px-4 space-y-1">
                {menuItems.map(item => (
                    <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200 text-sm font-medium
                            ${activeTab === item.id
                                ? 'bg-indigo-50 text-indigo-600 border border-indigo-100/50'
                                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900 border border-transparent'}
                        `}
                    >
                        <span className="text-lg opacity-80">{item.icon}</span>
                        {item.label}
                    </button>
                ))}
            </nav>

            <div className="p-6">
                <button
                    onClick={logout}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-all duration-300 text-sm font-semibold border border-transparent hover:border-rose-100"
                >
                    Logout
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
