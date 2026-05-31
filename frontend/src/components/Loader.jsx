import React from 'react';

const Loader = ({ label = "Processing Deep Learning Model..." }) => {
    return (
        <div className="w-full flex flex-col items-center justify-center py-20 animate-in fade-in zoom-in duration-500">
            <div className="relative w-24 h-24 mb-6">
                {/* Multiple overlapping rings for a high-tech AI feel */}
                <div className="absolute inset-0 rounded-full border-4 border-primary/20" />
                <div className="absolute inset-0 rounded-full border-t-4 border-primary animate-spin" />
                <div className="absolute inset-4 rounded-full border-b-4 border-blue-400 animate-spin-reverse duration-500" />
                <div className="absolute inset-8 rounded-full border-l-4 border-purple-500 animate-pulse" />
            </div>
            <p className="text-xl font-bold tracking-tight premium-text animate-pulse">{label}</p>
            <div className="mt-4 flex space-x-1.5 justify-center">
                <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]" />
                <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]" />
                <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" />
            </div>
        </div>
    );
};

export default Loader;
