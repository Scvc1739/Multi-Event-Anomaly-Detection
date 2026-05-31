import React from 'react';
import { Bell, User, Cpu } from 'lucide-react';

const Navbar = () => {
    const userName = localStorage.getItem('userName') || 'Guest';

    return (
        <nav className="h-16 fixed top-0 w-full z-50 border-b border-white/5 flex items-center justify-between px-6 bg-[#0A0D14]/80 backdrop-blur-md">
            <div className="flex items-center space-x-3 w-64">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-400 to-indigo-500 flex items-center justify-center shadow-glow-cyan text-white">
                    <Cpu className="w-5 h-5" />
                </div>
                <h1 className="text-xl font-black tracking-tight text-white uppercase">Multi Event Detection</h1>
            </div>

            {/* Center links removed as per reference design */}
            <div className="hidden lg:flex flex-1" />

            <div className="flex items-center space-x-4">
                <button className="relative p-2 text-slate-400 hover:text-white transition-colors bg-white/5 rounded-full border border-white/5 hover:border-white/10 hover:shadow-md">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full border-2 border-[#0A0D14]" />
                </button>
                <button className="flex border border-white/5 bg-white/5 hover:bg-white/10 p-1 pr-3 rounded-full items-center transition-all hover:shadow-lg">
                    <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold mr-2 border border-cyan-400/20 uppercase text-xs">
                        {userName.substring(0, 1)}
                    </div>
                    <div className="text-left hidden sm:block">
                        <p className="text-[11px] font-bold text-white leading-none tracking-tight">{userName}</p>
                        <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">Operator</p>
                    </div>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
