import React from 'react';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
    const { user } = useAuth();

    return (
        <div className="max-w-xl animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="bg-slate-50 h-28 relative border-b border-slate-100">
                    <div className="absolute -bottom-10 left-8">
                        <div className="w-20 h-20 bg-white p-1 rounded-2xl shadow-xl border border-slate-50">
                            <div className="w-full h-full bg-indigo-50 border border-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center font-bold text-2xl">
                                {user?.name?.charAt(0).toUpperCase()}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="pt-14 p-8 space-y-8">
                    <div>
                        <h3 className="text-xl font-bold text-slate-900 tracking-tight">{user?.name}</h3>
                        <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">Premium Member</p>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-1">
                            <p className="text-[10px] uppercase font-bold text-slate-300 tracking-widest">Email Address</p>
                            <p className="text-slate-600 text-sm font-semibold">{user?.email}</p>
                        </div>
                        <div className="space-y-1">
                            <p className="text-[10px] uppercase font-bold text-slate-300 tracking-widest">Status</p>
                            <div className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                                <p className="text-emerald-600 text-[11px] font-bold">ACTIVE</p>
                            </div>
                        </div>
                        <div className="space-y-1">
                            <p className="text-[10px] uppercase font-bold text-slate-300 tracking-widest">Joined On</p>
                            <p className="text-slate-600 text-sm font-semibold">Jan 14, 2026</p>
                        </div>
                        <div className="space-y-1">
                            <p className="text-[10px] uppercase font-bold text-slate-300 tracking-widest">Access Role</p>
                            <p className="text-slate-600 text-sm font-semibold">Super Admin</p>
                        </div>
                    </div>

                    <div className="pt-6 border-t border-slate-50 flex gap-3">
                        <button className="px-5 py-2 bg-slate-900 text-white text-[11px] font-bold rounded-lg hover:bg-black transition-all">
                            UPDATE PROFILE
                        </button>
                        <button className="px-5 py-2 bg-white text-slate-500 text-[11px] font-bold rounded-lg border border-slate-200 hover:bg-slate-50 transition-all text-center">
                            VIEW SETTINGS
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
