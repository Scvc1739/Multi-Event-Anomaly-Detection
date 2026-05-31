import React from 'react';
import { Play } from 'lucide-react';

const VideoPlayer = ({ label = "CAM_01_ENTRANCE", fps = 60, bitrate = "4.2 Mbps", children }) => {
    return (
        <div className="relative rounded-2xl overflow-hidden shadow-soft border border-slate-200 bg-slate-900 aspect-[2/1] group">
            {/* Background Gradient to simulate video */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900" />

            {children}

            <div className="absolute inset-0 flex items-center justify-center opacity-80 group-hover:scale-110 transition-transform duration-500 cursor-pointer backdrop-blur-sm bg-black/10">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center ring-1 ring-white/50 shadow-glow-cyan">
                    <Play className="w-6 h-6 text-white ml-1 fill-white" />
                </div>
            </div>

            <div className="absolute top-4 left-4 flex space-x-2">
                <div className="bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded shadow-sm flex items-center uppercase tracking-widest">
                    <div className="w-1.5 h-1.5 bg-white rounded-full mr-1.5 animate-pulse" />
                    LIVE
                </div>
                <div className="bg-white/10 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded border border-white/20 shadow-sm uppercase tracking-widest">
                    {label}
                </div>
            </div>

            <div className="absolute bottom-4 right-4 flex space-x-4 text-[10px] font-mono text-white/80 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                <div className="flex flex-col items-end leading-tight">
                    <span className="opacity-50 text-[8px] uppercase tracking-wider">Frame Rate</span>
                    <span>{fps} FPS</span>
                </div>
                <div className="w-[1px] bg-white/20" />
                <div className="flex flex-col items-end leading-tight">
                    <span className="opacity-50 text-[8px] uppercase tracking-wider">Bitrate</span>
                    <span>{bitrate}</span>
                </div>
            </div>
        </div>
    );
};

export default VideoPlayer;
