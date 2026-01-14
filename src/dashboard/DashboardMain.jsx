import React, { useState } from 'react';
import { useAuth } from './context/AuthContext';
import AuthForm from './components/AuthForm';
import Sidebar from './layout/Sidebar';
import Navbar from './layout/Navbar';
import Stats from './pages/Stats';
import Profile from './pages/Profile';

const DashboardContent = () => {
    const { isAuthenticated } = useAuth();
    const [activeTab, setActiveTab] = useState('stats');

    if (!isAuthenticated) {
        return <AuthForm />;
    }

    return (
        <div className="flex bg-slate-50 min-h-[600px] border border-slate-200 rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-500">
            <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
            <div className="flex-1 flex flex-col">
                <Navbar />
                <main className="flex-1 p-10 overflow-auto">
                    {activeTab === 'stats' ? <Stats /> : <Profile />}
                </main>
            </div>
        </div>
    );
};

const DashboardMain = () => {
    return <DashboardContent />;
};

export default DashboardMain;
