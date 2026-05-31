import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Target, Activity, Zap, ShieldAlert, Download, Cpu, ArrowLeft } from 'lucide-react';
import { api } from '../services/api';

const ResultsPage = () => {
    const location = useLocation();
    const detection = location.state?.detection || {
        type: 'Analysis Pending',
        confidence: 0,
        event_id: 'SV-PENDING-X',
        is_anomaly: false,
        metadata: { model_engine: 'Initializing...' }
    };

    const displayConf = (detection.confidence * 100).toFixed(1);
    const serverUrl = api.baseUrl.replace(/\/api$/, '');

    return (
        <div className="space-y-8 p-1 min-h-screen">
            <header className="mb-10 flex justify-between items-start">
                <div>
                    <div className="flex items-center space-x-4 mb-4">
                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500">System Analysis</span>
                        <div className="h-px w-12 bg-white/10" />
                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500">Event ID: {detection.event_id}</span>
                    </div>
                    <h1 className="text-5xl font-black text-white tracking-tighter uppercase">{detection.type}</h1>
                </div>
                <Link to="/upload" className="bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white px-6 py-3 rounded-xl border border-white/5 transition-all text-[10px] font-black uppercase tracking-widest flex items-center">
                    <ArrowLeft className="w-4 h-4 mr-2" /> New Ingestion
                </Link>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-[#151921]/60 border border-white/5 rounded-3xl overflow-hidden shadow-2xl relative group">
                        <div className="aspect-[16/9] relative overflow-hidden bg-black flex items-center justify-center">
                            {/* Blurred Backdrop for non-standard aspect ratios */}
                            {detection.evidence_image && (
                                <div 
                                    className="absolute inset-0 opacity-10 blur-3xl scale-110"
                                    style={{ 
                                        backgroundImage: `url(${serverUrl}${detection.evidence_image}?t=${Date.now()})`,
                                        backgroundSize: 'cover'
                                    }}
                                />
                            )}
                            
                            {detection.evidence_image ? (
                                <img 
                                    src={`${serverUrl}${detection.evidence_image}?t=${Date.now()}`} 
                                    alt="Anomaly Evidence" 
                                    className="relative z-10 max-w-full max-h-full object-contain shadow-2xl"
                                />
                            ) : (
                                <div className="relative z-10 w-full h-full flex items-center justify-center bg-white/5">
                                    <ShieldAlert className="w-20 h-20 text-slate-800" />
                                </div>
                            )}
                            
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                            <div className="absolute inset-x-0 bottom-0 py-10 opacity-0 group-hover:opacity-100 transition-opacity flex justify-center bg-black/40 backdrop-blur-sm z-20">
                                <span className="text-[9px] font-black text-cyan-400 uppercase tracking-[0.4em]">Pixel-Neutral Intelligence View</span>
                            </div>
                            
                            <div className="absolute top-10 left-10 p-4 border-l-2 border-t-2 border-cyan-400/40 w-32 h-32 pointer-events-none" />
                            <div className="absolute bottom-10 right-10 p-4 border-r-2 border-b-2 border-cyan-400/40 w-32 h-32 pointer-events-none" />
                        </div>

                        <div className="p-10 flex items-center justify-between bg-black/40 border-t border-white/5">
                            <div className="flex flex-col">
                                <div className="flex items-center space-x-4 mb-2">
                                    <div className="w-3 h-3 rounded-full bg-pink-500 animate-pulse shadow-glow-cyan" />
                                    <h2 className="text-4xl font-black text-white tracking-tighter uppercase">{detection.type}</h2>
                                </div>
                                <p className="text-[10px] text-slate-500 font-bold tracking-[0.2em] uppercase opacity-70">Spatio-Temporal Mapping: Active</p>
                            </div>
                            <div className="text-right">
                                <div className="text-6xl font-black text-cyan-400 tracking-tighter mb-1">{displayConf}%</div>
                                <div className="text-[9px] font-black text-cyan-400/50 uppercase tracking-[0.4em] flex items-center justify-end">
                                    {displayConf > 90 && <ShieldAlert className="w-3 h-3 mr-2 text-cyan-400 animate-pulse" />}
                                    Model Confidence {displayConf > 90 && <span className="ml-2 text-white bg-cyan-400/20 px-2 py-0.5 rounded-full text-[7px] border border-cyan-400/30">Verified</span>}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* AI Incident Briefing Section */}
                    {detection.description && (
                         <div className="bg-cyan-400/5 border border-cyan-400/10 rounded-3xl p-10 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-8 opacity-5">
                                <Activity size={100} className="text-cyan-400" />
                            </div>
                            <h3 className="text-[10px] font-black text-cyan-400 uppercase tracking-[0.4em] mb-6 flex items-center">
                                <Cpu className="w-4 h-4 mr-3 animate-pulse" />
                                AI Incident Briefing
                            </h3>
                            <p 
                                className="text-lg text-slate-300 font-medium leading-relaxed tracking-tight italic"
                                dangerouslySetInnerHTML={{ __html: `"${detection.description.replace(/\*\*(.*?)\*\*/g, (_, p1) => `<span class='text-white font-black uppercase tracking-tight'>${p1}</span>`)}"` }}
                            />
                            <div className="mt-6 flex items-center space-x-4">
                                <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Neural Narration Engine: V2.14</span>
                                <div className="h-px flex-1 bg-white/5" />
                                <div className="flex space-x-1">
                                    {[1, 2, 3].map(i => <div key={i} className="w-1 h-1 rounded-full bg-cyan-400/40 animate-bounce" style={{animationDelay: `${i * 0.2}s`}} />)}
                                </div>
                            </div>
                         </div>
                    )}

                    <div className="bg-[#151921]/40 border border-white/5 rounded-3xl p-10 space-y-8">
                        <div className="flex items-center justify-between">
                            <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">AI Node Metadata</h3>
                            <span className="text-[10px] font-mono text-cyan-400/60 uppercase">{detection.metadata?.model_engine}</span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div>
                                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Resolution</h4>
                                <p className="text-sm font-bold text-white uppercase">{detection.metadata?.resolution || 'Original (High-HD)'}</p>
                            </div>
                            <div>
                                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Processing Node</h4>
                                <p className="text-sm font-bold text-white uppercase">Compute-Alpha / Node-09</p>
                            </div>
                            <div>
                                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Security Hash</h4>
                                <p className="text-[10px] font-mono text-cyan-400/80 truncate">0x9f2a_48b1_def7_c394</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-8">
                    <div className="bg-gradient-to-br from-[#151921] to-black border border-white/5 p-10 rounded-3xl shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400/5 blur-[80px]" />
                        <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] mb-10 border-b border-white/5 pb-4">Neural Parameters</h3>
                        <div className="space-y-8">
                            <div>
                                <div className="flex justify-between text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-3">
                                    <span>Signal Precision</span>
                                    <span className="text-cyan-400">{displayConf}%</span>
                                </div>
                                <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                                    <div className="h-full bg-cyan-400 shadow-glow-cyan" style={{ width: `${displayConf}%` }} />
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-3">
                                    <span>Background Noise Filter</span>
                                    <span className="text-emerald-400">High</span>
                                </div>
                                <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                                    <div className="h-full bg-emerald-400 opacity-60 w-[94%]" />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <button className="w-full py-5 bg-red-600 hover:bg-red-500 text-white rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] flex items-center justify-center transition-all shadow-xl shadow-red-600/10">
                            <ShieldAlert className="w-4 h-4 mr-3" /> Dispatch Response
                        </button>
                        <button className="w-full py-5 bg-white/5 border border-white/10 hover:bg-white/10 text-slate-400 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] flex items-center justify-center transition-all">
                            <Download className="w-4 h-4 mr-3" /> Secure Evidence Log
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResultsPage;
