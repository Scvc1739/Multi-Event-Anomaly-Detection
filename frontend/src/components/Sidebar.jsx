import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, UploadCloud, Activity, History, Settings, ShieldAlert } from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import Card from './Card';

const Sidebar = () => {
    const menuItems = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
        { name: 'Upload Surveillance', icon: UploadCloud, path: '/upload' },
        { name: 'Event History', icon: History, path: '/history' },
    ];

    return (
        <aside className="w-64 fixed left-0 top-16 bottom-0 hidden lg:flex flex-col border-r border-white/5 bg-[#0A0D14]/80 backdrop-blur-3xl z-30">
            <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => twMerge(
                            "w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all text-sm font-semibold group",
                            isActive
                                ? "bg-gradient-to-r from-primary/20 to-primary/5 text-primary shadow-sm border border-primary/30"
                                : "text-slate-500 hover:text-slate-300 hover:bg-white/5 border border-transparent"
                        )}
                    >
                        <item.icon className="w-5 h-5 transition-colors text-current" />
                        <span>{item.name}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 mb-4 border-t border-white/5 space-y-4">
                <button
                    onClick={() => {
                        localStorage.clear();
                        window.location.href = '/';
                    }}
                    className="flex items-center space-x-2 px-4 py-2 text-slate-500 hover:text-red-500 transition-all text-xs font-bold uppercase tracking-widest group mx-auto"
                >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 group-hover:-translate-x-1 transition-transform">
                        <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" />
                    </svg>
                    <span>Log Out</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
