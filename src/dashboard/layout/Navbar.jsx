import React from 'react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user } = useAuth();

    return (
        <div className="h-20 bg-white border-b border-slate-100 flex items-center justify-between px-8 rounded-tr-3xl">
            <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-center text-slate-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>
                <input
                    placeholder="Search analytics..."
                    className="bg-transparent border-none outline-none text-slate-600 placeholder:text-slate-400 text-sm font-medium w-48"
                />
            </div>

            <div className="flex items-center gap-4">
                <div className="flex flex-col text-right">
                    <span className="text-sm font-bold text-slate-900 leading-tight">{user?.name}</span>
                    <span className="text-[11px] font-medium text-slate-400 tracking-wide uppercase">{user?.email}</span>
                </div>
                <div className="w-10 h-10 bg-indigo-50 border border-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center font-bold text-sm shadow-sm">
                    {user?.name?.charAt(0).toUpperCase()}
                </div>
            </div>
        </div>
    );
};

export default Navbar;
