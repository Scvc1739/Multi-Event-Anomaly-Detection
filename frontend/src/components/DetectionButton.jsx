import React from 'react';
import { Play, ShieldCheck, Zap } from 'lucide-react';

const DetectionButton = ({ onClick, isLoading }) => {
    return (
        <button
            onClick={onClick}
            disabled={isLoading}
            className={`relative group h-14 w-full flex items-center justify-center rounded-xl font-bold text-lg transition-all 
        ${isLoading
                    ? 'bg-secondary text-muted-foreground cursor-not-allowed shadow-none'
                    : 'bg-primary text-primary-foreground hover:scale-[1.02] shadow-[0_8px_20px_rgba(59,130,246,0.3)] hover:shadow-[0_12px_24px_rgba(59,130,246,0.4)] px-8 overflow-hidden'
                }`}
        >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out" />

            {isLoading ? (
                <div className="flex items-center space-x-3">
                    <Zap className="w-5 h-5 animate-pulse text-amber-500" />
                    <span>Analyzing Stream...</span>
                </div>
            ) : (
                <div className="flex items-center space-x-3">
                    <Play className="w-5 h-5 fill-current" />
                    <span>START ANALYSIS</span>
                    <ShieldCheck className="w-5 h-5 ml-1 transition-transform group-hover:rotate-12" />
                </div>
            )}
        </button>
    );
};

export default DetectionButton;
