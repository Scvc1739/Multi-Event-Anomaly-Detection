import React from 'react';
import { Camera, Maximize2, Play, Circle, Settings2 } from 'lucide-react';

const PreviewPanel = () => {
    return (
        <div className="premium-card overflow-hidden bg-black/40 group border-primary/10 hover:border-primary/30 transition-all">
            <div className="aspect-video relative overflow-hidden flex items-center justify-center">
                {/* Placeholder for video content */}
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/40 via-purple-900/20 to-transparent animate-pulse" />

                {/* Detection Overlay Simulation */}
                <div className="absolute top-1/4 left-1/3 w-32 h-44 border-2 border-red-500 rounded-sm pointer-events-none opacity-60">
                    <div className="bg-red-500 text-white text-[10px] absolute -top-4 -left-0.5 px-1 font-bold">PERSON: 0.98</div>
                </div>

                <div className="z-10 text-center space-y-4 group-hover:scale-105 transition-transform duration-700">
                    <div className="bg-primary/20 p-5 rounded-full ring-8 ring-primary/5">
                        <Play className="w-10 h-10 fill-primary text-primary" />
                    </div>
                    <p className="text-sm font-bold tracking-widest uppercase opacity-70">Video Preview Standby</p>
                </div>

                {/* Live status badges */}
                <div className="absolute top-4 left-4 flex space-x-2">
                    <div className="bg-red-600/80 px-2 py-1 rounded text-[10px] font-bold tracking-widest flex items-center shadow-lg backdrop-blur-sm">
                        <Circle className="w-2 h-2 fill-white mr-1.5 animate-pulse" />
                        LIVE FEED
                    </div>
                    <div className="bg-black/60 px-2 py-1 rounded text-[10px] font-bold tracking-widest backdrop-blur-sm border border-white/10 uppercase">
                        ENTRY_CAM_01
                    </div>
                </div>

                {/* Video Controls Overlay */}
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-between px-6">
                    <div className="flex space-x-4">
                        <Play className="w-4 h-4 cursor-pointer hover:text-primary transition-colors" />
                        <div className="text-xs font-mono text-white/70">00:00:24 / 00:08:42</div>
                    </div>
                    <div className="flex space-x-4">
                        <Maximize2 className="w-4 h-4 cursor-pointer hover:text-primary transition-colors" />
                        <Settings2 className="w-4 h-4 cursor-pointer hover:text-primary transition-colors" />
                    </div>
                </div>
            </div>

            <div className="p-4 border-t border-white/5 bg-secondary/20 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                    <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">System Operational</span>
                </div>
                <span className="text-[10px] font-mono opacity-50">FPS: 60.2 | BUFFER: 12%</span>
            </div>
        </div>
    );
};

export default PreviewPanel;
