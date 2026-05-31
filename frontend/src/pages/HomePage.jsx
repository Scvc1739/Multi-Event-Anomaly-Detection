import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, Zap, History, Bell, User, Cpu } from 'lucide-react';

const HomePage = () => {
    return (
        <div className="min-h-screen bg-[#0A0D14] text-slate-200 font-sans selection:bg-cyan-500/30 overflow-x-hidden relative">
            {/* Subtle Dot Pattern Overlay */}
            <div className="absolute inset-0 pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+CjxjaXJjbGUgY3g9IjIiIGN5PSIyIiByPSIxIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIi8+Cjwvc3ZnPg==')] opacity-50 z-0" />

            {/* Navbar specific to Home Page (Dark Mode) */}
            <nav className="fixed top-0 left-0 right-0 w-full z-50 px-8 py-5 flex items-center justify-between border-b border-white/5 backdrop-blur-md bg-[#0A0D14]/80">
                <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-400 to-indigo-500 flex items-center justify-center shadow-glow-cyan text-white">
                        <Cpu className="w-5 h-5" />
                    </div>
                    <h1 className="text-xl font-black tracking-tight text-white uppercase">Multi Event Detection</h1>
                </div>

                <div className="flex items-center space-x-6">
                    <Link to="/login" className="bg-cyan-400 hover:bg-cyan-300 text-slate-900 text-xs font-bold px-5 py-2.5 rounded-xl shadow-glow-cyan transition-all flex items-center transform hover:scale-105">
                        Login
                    </Link>
                    <div className="flex items-center space-x-5">
                        <Bell className="w-5 h-5 text-slate-400 hover:text-white cursor-pointer transition-colors" />
                        <div className="w-8 h-8 rounded-full border border-slate-600 flex items-center justify-center text-slate-400 hover:text-white cursor-pointer transition-colors bg-white/5">
                            <User className="w-4 h-4" />
                        </div>
                    </div>
                </div>
            </nav>

            <main className="relative z-10 max-w-6xl mx-auto px-6 pt-32 pb-20">

                {/* Header Section */}
                <div className="text-center max-w-4xl mx-auto mb-16 pt-8">

                    <h2 className="text-5xl md:text-6xl font-black text-white leading-[1.1] mb-6 tracking-tight">
                        Deep Learning-Based <span className="text-cyan-400">Multi-<br />Event Anomaly Detection</span> in<br /> Surveillance Videos
                    </h2>

                    <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
                        Experience the next generation of autonomous security. Our Multi Event Detection system identifies, classifies, and alerts critical events in real-time with sub-millisecond latency.
                    </p>

                    <div className="flex items-center justify-center space-x-6">
                        <Link to="/signup" className="bg-cyan-400 hover:bg-cyan-300 text-slate-900 font-bold px-8 py-3.5 rounded-xl shadow-glow-cyan transition-all flex items-center transform hover:scale-105">
                            Get Started <span className="ml-2 font-black">→</span>
                        </Link>
                    </div>
                </div>

                {/* Dashboard Preview Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-24">

                    {/* Main Feed Preview */}
                    <div className="lg:col-span-2 rounded-3xl border border-white/5 bg-slate-900/50 backdrop-blur-xl overflow-hidden relative shadow-[0_0_50px_rgba(6,182,212,0.1)] group h-[450px]">
                        {/* THE NEW AI SURVEILLANCE IMAGE */}
                        <img
                            src="/crowd_surveillance.png"
                            alt="Crowd Analysis"
                            className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-700"
                        />

                        {/* Technical Overlay Patterns (Enhanced) */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D14] via-transparent to-transparent opacity-60" />

                        {/* Top Cam Badge */}
                        <div className="absolute top-6 left-6 border border-cyan-400 text-cyan-400 text-[10px] font-bold px-4 py-1.5 bg-black/60 backdrop-blur-md uppercase tracking-widest flex items-center font-mono">
                            MULTI-NODE // AI GRID FEED
                        </div>

                        <div className="absolute bottom-6 left-6">
                            <div className="flex items-center text-red-500 text-sm font-black tracking-widest uppercase mb-2 drop-shadow-[0_2px_10px_rgba(239,68,68,0.5)]">
                                <div className="w-2.5 h-2.5 rounded-full bg-red-500 mr-2 shadow-glow-red animate-pulse" />
                                Anomaly Detected: Multiple Critical Events
                            </div>
                            <div className="text-slate-400 text-[10px] font-mono tracking-widest">
                                Composite Feed: Traffic | Violence | Theft | Crowd Density
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-6">
                        {/* Accuracy Stats */}
                        <div className="bg-[#151921] border border-white/5 rounded-2xl p-8 flex flex-col justify-center text-center relative overflow-hidden group hover:border-white/10 transition-colors h-48">
                            <h3 className="text-4xl font-black text-cyan-400 mb-2">99.8%</h3>
                            <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Inference Accuracy</p>
                            <div className="w-full bg-slate-800 h-1 mt-6 rounded-full overflow-hidden">
                                <div className="h-full w-full bg-cyan-400 rounded-full" />
                            </div>
                            {/* Abstract chart icon in background */}
                            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/5 rounded-xl opacity-20 transform rotate-12" />
                        </div>

                        {/* Live Analysis Terminal */}
                        <div className="bg-[#151921] border border-white/5 rounded-2xl p-6 flex-1 hover:border-white/10 transition-colors">
                            <div className="flex justify-between items-center mb-6 border-b border-white/5 pb-3">
                                <h4 className="text-[10px] uppercase font-bold tracking-widest text-slate-300">Live Analysis</h4>
                                <Cpu className="w-4 h-4 text-cyan-400 animate-pulse" />
                            </div>

                            <div className="space-y-4 font-mono text-xs">
                                <div className="flex flex-row justify-between w-full">
                                    <span className="text-slate-500">Crowd Density</span>
                                    <span className="text-cyan-400">Normal</span>
                                </div>
                                <div className="flex flex-row justify-between w-full">
                                    <span className="text-slate-500">Motion Vector</span>
                                    <span className="text-cyan-400">0.42m/s</span>
                                </div>
                                <div className="flex flex-row justify-between w-full">
                                    <span className="text-slate-500">Neural Load</span>
                                    <span className="text-cyan-400">14%</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Feature Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="space-y-4">
                        <div className="w-10 h-10 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-xl flex items-center justify-center">
                            <Eye className="w-5 h-5" />
                        </div>
                        <h4 className="text-lg font-bold text-white tracking-tight">Multi-Event Recognition</h4>
                        <p className="text-sm text-slate-500 leading-relaxed font-normal">
                            Simultaneously detect multiple anomalies including loitering, abandoned objects, and violent behavior using specialized neural architectures.
                        </p>
                    </div>
                    <div className="space-y-4">
                        <div className="w-10 h-10 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-xl flex items-center justify-center">
                            <Zap className="w-5 h-5" />
                        </div>
                        <h4 className="text-lg font-bold text-white tracking-tight">Edge Processing</h4>
                        <p className="text-sm text-slate-500 leading-relaxed font-normal">
                            Minimized bandwidth usage and maximum privacy with high-speed inference performed directly at the edge or within private cloud nodes.
                        </p>
                    </div>
                    <div className="space-y-4">
                        <div className="w-10 h-10 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-xl flex items-center justify-center">
                            <History className="w-5 h-5" />
                        </div>
                        <h4 className="text-lg font-bold text-white tracking-tight">Forensic Search</h4>
                        <p className="text-sm text-slate-500 leading-relaxed font-normal">
                            Instantly traverse weeks of archival footage with AI-powered semantic search. Find exactly what you need in seconds, not hours.
                        </p>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="border-t border-white/5 py-8 mt-12 bg-[#0A0D14]">
                <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-[10px] uppercase tracking-widest font-bold text-slate-500">
                    <div className="mb-4 md:mb-0">
                        <span className="text-white">Multi Event Detection</span><br />
                        <span className="opacity-50 tracking-normal text-[9px]">© 2026 AI Surveillance Research Lab. All rights reserved.</span>
                    </div>
                    <div className="flex space-x-8">
                        <a href="#" className="hover:text-white transition-colors">Privacy Protocol</a>
                        <a href="#" className="hover:text-white transition-colors">Security Standards</a>
                        <a href="#" className="hover:text-white transition-colors">API Access</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default HomePage;
