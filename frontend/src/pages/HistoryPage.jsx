import React from 'react';
import HistoryTable from '../components/HistoryTable';
import { Search, Filter, Download } from 'lucide-react';

const HistoryPage = () => {
    return (
        <div className="space-y-8 p-1 min-h-screen">
            <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
                <div className="max-w-xl">
                    <h1 className="text-4xl font-black text-white tracking-tighter mb-4 uppercase">Neural Archive Logs</h1>
                    <p className="text-slate-500 font-medium text-base leading-relaxed opacity-80 uppercase tracking-widest text-[11px]">
                        Search, filter, and export historical anomaly records from the multi-node AI grid.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
                    <div className="relative flex-1 sm:w-80 group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                        <input
                            type="text"
                            placeholder="SEARCH EVENT ID OR CAMERA..."
                            className="w-full pl-12 pr-6 py-3 bg-[#151921]/60 border border-white/5 rounded-2xl text-white text-[10px] font-black uppercase tracking-widest focus:outline-none focus:border-cyan-400/30 focus:shadow-glow-cyan/5 transition-all placeholder-slate-600"
                        />
                    </div>
                    <button className="w-full sm:w-auto px-6 py-3 bg-black border border-white/5 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition-colors flex items-center justify-center">
                        <Filter className="w-4 h-4 mr-3" /> Filter
                    </button>
                    <button className="w-full sm:w-auto px-8 py-3 bg-cyan-400 text-slate-900 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-cyan-300 transition-all shadow-glow-cyan flex items-center justify-center">
                        <Download className="w-4 h-4 mr-3" /> Export Archive
                    </button>
                </div>
            </header>

            <HistoryTable />
        </div>
    );
};

export default HistoryPage;
