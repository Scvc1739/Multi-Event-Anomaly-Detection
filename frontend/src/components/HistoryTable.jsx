import React, { useState, useEffect } from 'react';
import Card from './Card';
import EventBadge from './EventBadge';
import { MoreHorizontal, Loader2, Database, Video, Trash2 } from 'lucide-react';
import { api } from '../services/api';

const HistoryTable = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deletingIds, setDeletingIds] = useState(new Set());

    const handleDelete = async (eventId, rawId) => {
        if (!window.confirm(`CONFIRM: Purge archival record ${eventId}?`)) return;
        
        setDeletingIds(prev => new Set(prev).add(rawId));
        try {
            await api.deleteEvent(rawId);
            setEvents(prev => prev.filter(e => e.rawId !== rawId));
        } catch (error) {
            console.error("Archive purge failed", error);
            alert("Security Error: Neural archive could not be modified.");
        } finally {
            setDeletingIds(prev => {
                const next = new Set(prev);
                next.delete(rawId);
                return next;
            });
        }
    };

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const data = await api.getHistory();
                if (Array.isArray(data)) {
                    const formatted = data.map(record => {
                        const topAnomaly = record.anomalies && record.anomalies.length > 0 ? record.anomalies[0] : null;
                        const dateObj = new Date(record.timestamp);
                        const formattedDate = !isNaN(dateObj) ? dateObj.toLocaleString() : 'N/A';

                        return {
                            id: record._id.substring(record._id.length - 6).toUpperCase(),
                            type: topAnomaly ? topAnomaly.type : 'Normal Activity',
                            camera: record.file_analyzed,
                            date: formattedDate,
                            status: topAnomaly && topAnomaly.is_anomaly ? 'Critical' : 'Safe',
                            thumbnail: topAnomaly ? topAnomaly.evidence_image : null,
                            rawId: record._id
                        };
                    });
                    setEvents(formatted);
                }
            } catch (error) {
                console.error("Failed loading history table", error);
            } finally {
                setLoading(false);
            }
        };

        fetchHistory();
        const interval = setInterval(fetchHistory, 10000);
        return () => clearInterval(interval);
    }, []);

    return (
        <Card noPadding className="bg-[#151921]/40 border border-white/5 overflow-hidden rounded-3xl shadow-2xl relative">
            <div className="overflow-x-auto overflow-y-auto max-h-[600px] scrollbar-hide">
                <table className="w-full text-left text-xs">
                    <thead className="bg-white/5 border-b border-white/5 text-slate-500 font-black uppercase tracking-widest sticky top-0 z-10 backdrop-blur-md">
                        <tr>
                            <th className="px-10 py-6">Event ID</th>
                            <th className="px-10 py-6 text-center">Visual Evidence</th>
                            <th className="px-10 py-6">Intelligence</th>
                            <th className="px-10 py-6">Source & Time</th>
                            <th className="px-10 py-6">Status</th>
                            <th className="px-10 py-6 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {loading && events.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="px-10 py-24 text-center">
                                    <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-cyan-400" />
                                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-cyan-400/60">Retrieving Neural Archive...</p>
                                </td>
                            </tr>
                        ) : events.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="px-10 py-24 text-center">
                                    <Database className="w-12 h-12 mx-auto mb-4 opacity-10 text-slate-500" />
                                    <p className="text-sm font-black text-slate-600 uppercase tracking-widest">No Records Found</p>
                                </td>
                            </tr>
                        ) : events.map((evt, i) => (
                            <tr key={i} className="hover:bg-white/5 transition-colors group">
                                <td className="px-10 py-6 font-mono text-[9px] uppercase font-black text-slate-500" title={evt.rawId}>{evt.id}</td>
                                <td className="px-10 py-4 text-center">
                                    <div className="w-28 h-16 bg-black rounded-xl border border-white/10 overflow-hidden relative group-hover:border-cyan-400/50 transition-all cursor-pointer shadow-xl flex items-center justify-center mx-auto">
                                        {evt.thumbnail ? (
                                            <img 
                                                src={`${api.baseUrl.replace(/\/api$/, '')}${evt.thumbnail}?t=${Date.now()}`} 
                                                alt="Snapshot"
                                                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                                                onError={(e) => {
                                                    e.target.style.display = 'none';
                                                    e.target.parentElement.innerHTML = '<span class="text-[8px] opacity-20 uppercase font-black tracking-tighter">NO_IMG</span>';
                                                }}
                                            />
                                        ) : (
                                            <Video className="w-6 h-6 text-slate-700" />
                                        )}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-2">
                                            <span className="text-[7px] font-black text-cyan-400 uppercase tracking-tighter">PREVIEW</span>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-10 py-6">
                                    <EventBadge type={evt.type} />
                                </td>
                                <td className="px-10 py-6">
                                    <div className="flex flex-col space-y-1">
                                        <div className="flex items-center space-x-2 text-slate-300 font-black tracking-tight">
                                            <Video className="w-3 h-3 text-slate-600" />
                                            <span className="truncate max-w-[140px] uppercase">{evt.camera}</span>
                                        </div>
                                        <span className="text-slate-500 font-mono italic opacity-60 text-[9px] whitespace-nowrap">{evt.date}</span>
                                    </div>
                                </td>
                                <td className="px-10 py-6">
                                    <span className={`text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-lg border ${evt.status === 'Critical'
                                            ? 'bg-red-500/10 text-red-500 border-red-500/20'
                                            : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                                        }`}>
                                        {evt.status}
                                    </span>
                                </td>
                                <td className="px-10 py-6 text-right">
                                    <button 
                                        disabled={deletingIds.has(evt.rawId)}
                                        onClick={() => handleDelete(evt.id, evt.rawId)}
                                        className={`p-2 rounded-lg transition-all border ${
                                            deletingIds.has(evt.rawId)
                                                ? 'bg-slate-800 text-slate-600 border-white/5 cursor-not-allowed'
                                                : 'bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white border-red-500/20'
                                        }`}
                                        title="Purge Record"
                                    >
                                        {deletingIds.has(evt.rawId) ? (
                                            <Loader2 className="w-3 h-3 animate-spin" />
                                        ) : (
                                            <Trash2 className="w-3 h-3" />
                                        )}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Card>
    );
};

export default HistoryTable;
