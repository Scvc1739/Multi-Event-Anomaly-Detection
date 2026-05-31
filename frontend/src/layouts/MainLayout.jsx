import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const MainLayout = () => {
    return (
        <div className="min-h-screen bg-[#0A0D14] flex flex-col font-sans text-slate-200">
            <Navbar />
            <div className="flex flex-1 overflow-hidden pt-16 bg-[#0A0D14]">
                <Sidebar />
                <main className="flex-1 overflow-y-auto p-4 lg:p-8 ml-0 lg:ml-64 relative z-0">
                    <div className="max-w-7xl mx-auto pb-12 animate-in fade-in slide-in-from-bottom-2 duration-700">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default MainLayout;
