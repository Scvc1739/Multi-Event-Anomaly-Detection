import React from 'react';
import { Settings as SettingsIcon, Brain, Shield, Bell, Cloud, HardDrive, Database, Globe } from 'lucide-react';

const Settings = () => {
    const settingsSections = [
        { title: 'Model Engine', icon: Brain, desc: 'Deep learning configuration and GPU settings', active: true },
        { title: 'Detection Thresholds', icon: Shield, desc: 'Sensitivity and sensitivity of anomaly detection' },
        { title: 'Notification Channels', icon: Bell, desc: 'Email, SMS, and webhook integrations' },
        { title: 'Cloud & Archive', icon: Cloud, desc: 'Storage locations and retention policies' },
        { title: 'Local Resources', icon: HardDrive, desc: 'Disk space limits and temporal caching' },
        { title: 'API & Integrations', icon: Globe, desc: 'External access and third-party tools' },
    ];

    return (
        <div className="space-y-8 max-w-5xl">
            <header className="space-y-1">
                <h1 className="text-3xl font-bold tracking-tight">System <span className="gradient-text">Configuration</span></h1>
                <p className="text-muted-foreground">Manage your AI model parameters and system integrations.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {settingsSections.map((section, i) => (
                    <div key={i} className={`premium-card p-6 flex flex-col group cursor-pointer transition-all ${section.active ? 'border-primary/50 ring-4 ring-primary/5 bg-primary/5' : 'hover:bg-secondary/30'}`}>
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-all group-hover:rotate-12 ${section.active ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground group-hover:text-primary'}`}>
                            <section.icon className="w-6 h-6" />
                        </div>
                        <h3 className="text-lg font-bold mb-2">{section.title}</h3>
                        <p className="text-xs text-muted-foreground leading-relaxed flex-1">{section.desc}</p>
                        <div className="mt-6 flex items-center text-[10px] font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                            MANAGE SETTINGS →
                        </div>
                    </div>
                ))}
            </div>

            <div className="premium-card p-8 bg-secondary/20">
                <div className="flex items-center space-x-4 mb-8">
                    <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center">
                        <Database className="w-6 h-6" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold">Deep Learning Weights</h3>
                        <p className="text-sm text-muted-foreground">Current deployment: SpatioTemporal_Conv3D_V4.2 (Latest)</p>
                    </div>
                    <button className="ml-auto bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2 rounded-lg text-sm font-bold shadow-lg shadow-emerald-500/20 transition-all">CHECK FOR UPDATES</button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 rounded-xl bg-background/50 border border-white/5">
                    <div className="space-y-1">
                        <span className="text-[10px] uppercase font-bold text-muted-foreground">Version</span>
                        <p className="font-mono text-xs font-bold">4.2.0.412-stable</p>
                    </div>
                    <div className="space-y-1">
                        <span className="text-[10px] uppercase font-bold text-muted-foreground">Size</span>
                        <p className="font-mono text-xs font-bold">1.24 GB</p>
                    </div>
                    <div className="space-y-1">
                        <span className="text-[10px] uppercase font-bold text-muted-foreground">Accuracy</span>
                        <p className="font-mono text-xs font-bold text-emerald-500">98.24%</p>
                    </div>
                    <div className="space-y-1 text-right">
                        <span className="text-[10px] uppercase font-bold text-muted-foreground">Status</span>
                        <p className="font-mono text-xs font-bold text-primary">LOADED</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
