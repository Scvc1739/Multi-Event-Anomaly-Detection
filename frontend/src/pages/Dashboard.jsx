import React, { useState, useEffect } from 'react';
import { ShieldAlert, Video, ExternalLink, Database, Loader2, Trash2 } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import EventBadge from '../components/EventBadge';
import { api } from '../services/api';

const Dashboard = () => {
    const navigate = useNavigate();
    const [stats, setStats] = useState([
        { title: 'SYSTEM UPTIME', value: '100.0%', color: 'text-cyan-400' },
        { title: 'DETECTIONS (24H)', value: '0', color: 'text-white' },
        { title: 'CRITICAL ALERTS', value: '00', color: 'text-orange-500' },
        { title: 'ACTIVE NODES', value: '14 / 14', color: 'text-white' },
    ]);

    const [recentEvents, setRecentEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deletingIds, setDeletingIds] = useState(new Set());

    const handleDelete = async (eventId, rawId) => {
        console.log(`[*] Initiating purge for event: ${eventId} (DB ID: ${rawId})`);
        
        if (!window.confirm(`CONFIRMATION: Permanently purge tactical log ${eventId}?`)) {
            return;
        }
        
        setDeletingIds(prev => new Set(prev).add(rawId));
        
        try {
            const result = await api.deleteEvent(rawId);
            console.log("[+] Purge confirmed:", result);
            setRecentEvents(prev => prev.filter(evt => evt.rawId !== rawId));
        } catch (err) {
            console.error("[-] Purge failed:", err);
            alert("Security Error: Unable to purge neural log. Check connectivity.");
        } finally {
            setDeletingIds(prev => {
                const next = new Set(prev);
                next.delete(rawId);
                return next;
            });
        }
    };

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                // Fetch detection history
                const data = await api.getHistory();

                if (Array.isArray(data)) {
                    // Update recent events (last 5 for the dashboard)
                    const formattedEvents = data.slice(0, 5).map(record => {
                        const topAnomaly = record.anomalies?.[0] || {};
                        return {
                            id: record._id.substring(record._id.length - 6).toUpperCase(),
                            cam: record.file_analyzed || 'UNKNOWN_NODE',
                            type: topAnomaly.type || 'UNDEFINED EVENT',
                            conf: Math.round((topAnomaly.confidence || 0) * 100),
                            time: new Date(record.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                            thumbnail: topAnomaly.evidence_image || null,
                            fullDetection: {
                                type: topAnomaly.type || 'Unknown Anomaly',
                                confidence: topAnomaly.confidence || 0,
                                event_id: topAnomaly.event_id || record._id.substring(record._id.length - 8).toUpperCase(),
                                is_anomaly: topAnomaly.is_anomaly || false,
                                evidence_image: topAnomaly.evidence_image,
                                description: topAnomaly.description || `Tactical analysis complete for node ${record.file_analyzed}.`,
                                metadata: topAnomaly.metadata || {
                                    model_engine: 'Hybrid YOLO-LRCN Processor',
                                    resolution: '1920x1080 (HD)'
                                },
                            },
                            rawId: record._id
                        };
                    }).filter(evt => !deletingIds.has(evt.rawId));
                    
                    setRecentEvents(formattedEvents);

                    // Update stats counters
                    setStats(prev => prev.map(s => {
                        if (s.title === 'DETECTIONS (24H)') {
                            return { ...s, value: data.length.toLocaleString() };
                        }
                        if (s.title === 'CRITICAL ALERTS') {
                            const criticalCount = data.filter(r => (r.anomalies?.[0]?.confidence || 0) > 0.8).length;
                            return { ...s, value: criticalCount.toString().padStart(2, '0') };
                        }
                        return s;
                    }));
                }
            } catch (err) {
                console.error("Dashboard sync error:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
        const interval = setInterval(fetchDashboardData, 10000); // Sync every 10s
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="space-y-8 p-1">
            {/* Header section */}
            <div className="flex justify-between items-start">
                <div>
                    <h1 className="text-4xl font-black text-white tracking-tighter uppercase mb-2">System Status</h1>
                    <p className="text-slate-500 font-medium text-[10px] opacity-80 uppercase tracking-widest leading-relaxed">
                        Real-time monitoring across 14 synchronized AI nodes.
                    </p>
                </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <Card key={i} className="bg-[#151921]/60 border-white/5 p-8 rounded-2xl group hover:border-white/10 transition-colors">
                        <h3 className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 mb-4">{stat.title}</h3>
                        <p className={`text-4xl font-black tracking-tighter ${stat.color}`}>{stat.value}</p>
                    </Card>
                ))}
            </div>


            {/* Events section */}
            <div className="space-y-6 pt-6">
                <div className="flex justify-between items-end px-1">
                    <h2 className="text-2xl font-black text-white tracking-tight uppercase">Recent Tactical Events</h2>
                    <NavLink to="/history" className="text-[10px] font-black text-cyan-400 flex items-center hover:underline uppercase tracking-widest">
                        View History Report <ExternalLink className="w-3 h-3 ml-2" />
                    </NavLink>
                </div>

                <Card noPadding className="bg-[#151921]/40 border border-white/5 overflow-hidden rounded-3xl shadow-2xl min-h-[300px] flex flex-col">
                    {loading && recentEvents.length === 0 ? (
                        <div className="flex-1 flex flex-col items-center justify-center p-12 text-slate-500">
                            <Loader2 className="w-8 h-8 animate-spin mb-4 text-cyan-400" />
                            <p className="text-[10px] font-bold uppercase tracking-widest text-cyan-400/60">Synchronizing AI Node Lattice...</p>
                        </div>
                    ) : recentEvents.length > 0 ? (
                        <table className="w-full text-left text-xs">
                            <thead className="bg-white/5 border-b border-white/5 text-slate-500 font-black uppercase tracking-widest sticky top-0 z-10 backdrop-blur-md">
                                <tr>
                                    <th className="px-10 py-6">Source Node</th>
                                    <th className="px-10 py-6 text-center">Visual Evidence</th>
                                    <th className="px-10 py-6 text-center">Confidence</th>
                                    <th className="px-10 py-6 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {recentEvents.map((evt, i) => (
                                    <tr key={i} className="hover:bg-white/5 transition-colors group">
                                        <td className="px-10 py-6">
                                            <div className="flex flex-col space-y-1">
                                                <div className="flex items-center space-x-2 text-slate-300 font-black tracking-tight uppercase">
                                                    <Video className="w-3 h-3 text-slate-600" />
                                                    <span className="truncate max-w-[140px]">{evt.cam}</span>
                                                </div>
                                                <span className="text-slate-500 font-mono italic opacity-60 text-[9px]">{evt.time}</span>
                                            </div>
                                        </td>
                                        <td className="px-10 py-4 text-center">
                                            <div className="flex flex-col items-center space-y-3">
                                                 <div className="w-24 h-14 bg-black rounded-lg border border-white/10 overflow-hidden shadow-lg relative group-hover:border-cyan-400/30 transition-all mx-auto">
                                                    {evt.thumbnail ? (
                                                        <img 
                                                            src={`${api.baseUrl.replace(/\/api$/, '')}${evt.thumbnail}?t=${Date.now()}`} 
                                                            alt="Snapshot"
                                                            className="w-full h-full object-cover"
                                                        />
                                                    ) : (
                                                        <div className="w-full h-full flex items-center justify-center opacity-20">
                                                            <Video className="w-6 h-6" />
                                                        </div>
                                                    )}
                                                </div>
                                                <EventBadge type={evt.type} />
                                            </div>
                                        </td>
                                        <td className="px-10 py-6 text-center">
                                            <div className="flex flex-col items-center">
                                                <div className="text-lg font-black text-cyan-400 tracking-tighter">{evt.conf}%</div>
                                                <div className="text-[8px] font-black text-slate-600 uppercase tracking-widest mt-1">Match Factor</div>
                                            </div>
                                        </td>
                                        <td className="px-10 py-6 text-right">
                                            <div className="flex items-center justify-end space-x-3">
                                                <button 
                                                    onClick={() => navigate('/results', { state: { detection: evt.fullDetection } })}
                                                    className="px-6 py-2 bg-white/5 hover:bg-cyan-400 hover:text-slate-900 border border-white/5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all shadow-glow-cyan/0 hover:shadow-glow-cyan"
                                                >
                                                    Review Report
                                                </button>
                                                <button 
                                                    type="button"
                                                    disabled={deletingIds.has(evt.rawId)}
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        e.stopPropagation();
                                                        handleDelete(evt.id, evt.rawId);
                                                    }}
                                                    className={`p-2.5 rounded-xl transition-all group/del border ${
                                                        deletingIds.has(evt.rawId) 
                                                            ? 'bg-slate-800 text-slate-600 border-white/5 cursor-not-allowed' 
                                                            : 'bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white border-red-500/20'
                                                    }`}
                                                    title={deletingIds.has(evt.rawId) ? "Purging..." : "Purge Log"}
                                                >
                                                    {deletingIds.has(evt.rawId) ? (
                                                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                                    ) : (
                                                        <Trash2 className="w-3.5 h-3.5" />
                                                    )}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center p-16 text-center space-y-4">
                            <div className="p-4 rounded-2xl bg-white/5 text-slate-600">
                                <Database className="w-10 h-10" />
                            </div>
                            <div>
                                <h3 className="text-white font-bold uppercase tracking-tight mb-1">No Activity Detected</h3>
                                <p className="text-slate-500 text-[10px] uppercase tracking-widest font-medium">Initial synchronization complete. Nodes are idling.</p>
                            </div>
                            <NavLink to="/upload" className="mt-4 px-8 py-3 bg-cyan-400 hover:bg-cyan-300 text-slate-900 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-glow-cyan">
                                Dispatch Ingestion
                            </NavLink>
                        </div>
                    )}
                </Card>
            </div>
        </div>
    );
};

export default Dashboard;
