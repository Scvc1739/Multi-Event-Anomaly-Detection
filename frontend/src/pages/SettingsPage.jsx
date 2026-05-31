import React from 'react';
import Card from '../components/Card';
import { Settings as SettingsIcon, Brain, Video, Bell, Database, HardDrive } from 'lucide-react';

const SettingsPage = () => {
    const settingsSections = [
        { title: 'Model Settings', icon: Brain, desc: 'Detection sensitivity, thresholds, and AI versioning.', color: 'text-primary bg-cyan-50 group-hover:bg-cyan-100' },
        { title: 'Camera Config', icon: Video, desc: 'Add, remove, or manage RTSP camera streams.', color: 'text-indigo-500 bg-indigo-50 group-hover:bg-indigo-100' },
        { title: 'Notification Rules', icon: Bell, desc: 'Email, SMS limits, and desktop alert parameters.', color: 'text-amber-500 bg-amber-50 group-hover:bg-amber-100' },
        { title: 'Storage & History', icon: Database, desc: 'Log retention policies and DB connections.', color: 'text-emerald-500 bg-emerald-50 group-hover:bg-emerald-100' },
    ];

    return (
        <div className="space-y-6 max-w-5xl">
            <header className="mb-8 border-b border-slate-200 pb-6">
                <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight mb-2">System Configuration</h1>
                <p className="text-slate-500">Manage neural network parameters, external nodes, and administrator preferences.</p>
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {settingsSections.map((sec, i) => (
                    <Card key={i} className="border border-slate-200 hover:border-slate-300 hover:shadow-md cursor-pointer transition-all group flex items-start space-x-4 bg-white">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${sec.color}`}>
                            <sec.icon className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-slate-800 mb-1 transition-colors">{sec.title}</h3>
                            <p className="text-xs text-slate-500 leading-relaxed font-medium">{sec.desc}</p>
                        </div>
                    </Card>
                ))}
            </div>

            <Card className="border border-slate-200 shadow-sm space-y-6 bg-white">
                <div className="flex items-center space-x-3 border-b border-slate-100 pb-4">
                    <div className="p-2 bg-slate-100 rounded-lg">
                        <SettingsIcon className="w-5 h-5 text-slate-600" />
                    </div>
                    <h2 className="text-lg font-bold text-slate-800">Quick Parameter Adjustment</h2>
                </div>

                <div className="space-y-8 px-2 py-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                        <div className="space-y-1">
                            <label className="text-xs font-bold uppercase tracking-widest text-slate-800">Detection Sensitivity</label>
                            <p className="text-[10px] text-slate-500 leading-tight">Lower values increase model false positives.</p>
                        </div>
                        <div className="md:col-span-2 flex items-center space-x-6">
                            <input type="range" className="w-full accent-primary h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer" defaultValue={75} />
                            <span className="font-mono text-sm font-bold w-12 text-center bg-slate-100 py-1 rounded-md text-slate-700">75%</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center border-t border-slate-100 pt-8">
                        <div className="space-y-1">
                            <label className="text-xs font-bold uppercase tracking-widest text-slate-800">Theme Preference</label>
                            <p className="text-[10px] text-slate-500 leading-tight">Force light or dark aesthetic modes.</p>
                        </div>
                        <div className="md:col-span-2 flex items-center space-x-4">
                            <select className="bg-slate-50 border border-slate-200 text-slate-700 text-sm rounded-xl focus:ring-primary focus:border-primary block p-3 outline-none font-bold w-full max-w-xs shadow-sm cursor-pointer hover:border-primary transition-colors">
                                <option>Light Theme (Default)</option>
                                <option>Dark Mode (Night Ops)</option>
                                <option>System Default</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="pt-6 border-t border-slate-100 flex justify-end">
                    <button className="px-6 py-3 bg-slate-800 text-white rounded-xl text-sm font-bold shadow-md hover:bg-slate-700 transition-all flex items-center">
                        <HardDrive className="w-4 h-4 mr-2" />
                        Save Configurations
                    </button>
                </div>
            </Card>
        </div>
    );
};

export default SettingsPage;
