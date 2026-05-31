import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import UploadBox from '../components/UploadBox';
import { ToggleRight, ToggleLeft, Video, Settings2, Trash2, ShieldCheck, Fingerprint, Target, AlertTriangle, Zap, CheckCircle2 } from 'lucide-react';
import { api } from '../services/api';

const UploadPage = () => {
    const navigate = useNavigate();
    const [selectedFile, setSelectedFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [status, setStatus] = useState('');
    const [analysisResult, setAnalysisResult] = useState(null);

    const handleFileSelect = (file) => {
        setSelectedFile(file);
        setAnalysisResult(null); // Reset result on new file
        setStatus(`Ready: ${file.name}`);
    };

    const handleStartAnalysis = async () => {
        if (!selectedFile) return;

        setUploading(true);
        setAnalysisResult(null);
        setStatus('Initiating Hybrid AI Scan (YOLOv8 + C3D)...');

        try {
            const result = await api.uploadVideo(selectedFile);
            console.log("AI Cluster Response:", result);
            
            // Intelligence extraction: Handle both single-record and multi-record formats
            const record = result.record || result;
            const detectionData = record.anomalies;

            if (detectionData) {
                setStatus('Analysis Complete. Syncing results...');
                setTimeout(() => {
                    navigate('/results', { state: { detection: detectionData } });
                }, 500);
            } else {
                throw new Error("No intelligence data returned from AI node");
            }
        } catch (error) {
            console.error("Analysis Failed:", error);
            setStatus('Error: Connection to AI Node Timed Out');
            setUploading(false);
        }
    };

    return (
        <div className="space-y-8 p-2 min-h-screen">
            <header className="mb-10 max-w-4xl">
                <h1 className="text-4xl font-black text-white tracking-tighter mb-4">Ingest New Intelligence</h1>
                <p className="text-slate-500 font-medium text-base leading-relaxed uppercase tracking-widest text-[11px] opacity-70">
                    Securely upload high-definition CCTV footage or static surveillance imagery for real-time neural processing.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-10">
                    <UploadBox onFileSelect={handleFileSelect} />

                    {selectedFile && (
                        <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-2xl p-6 animate-in fade-in slide-in-from-top-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-4">
                                    <div className="w-12 h-12 bg-cyan-400/20 rounded-xl flex items-center justify-center text-cyan-400">
                                        <Video className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="text-white font-black text-sm uppercase tracking-tight">{selectedFile.name}</h4>
                                        <p className="text-[10px] text-cyan-400/70 font-bold tracking-widest uppercase">{status}</p>
                                    </div>
                                </div>
                                <button
                                    onClick={handleStartAnalysis}
                                    disabled={uploading}
                                    className="bg-cyan-400 hover:bg-cyan-300 text-slate-900 font-black px-8 py-3 rounded-xl shadow-glow-cyan transition-all text-[11px] uppercase tracking-widest flex items-center disabled:opacity-50"
                                >
                                    {uploading ? <Zap className="w-4 h-4 animate-pulse mr-2" /> : <Zap className="w-4 h-4 mr-2" />}
                                    {uploading ? 'Processing...' : 'Initiate Deep Analysis'}
                                </button>
                            </div>
                        </div>
                    )}


                </div>

                <div className="space-y-8">
                    <div className="bg-[#151921]/60 border border-white/5 backdrop-blur-xl p-8 rounded-3xl space-y-8 shadow-2xl">
                        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 border-b border-white/5 pb-4">Analysis Configuration</h3>
                        <div className="space-y-4">
                            {['Facial Recognition', 'Object Tracking', 'Anomaly Detection'].map((item) => (
                                <div key={item} className="flex items-center justify-between bg-white/5 p-4 rounded-xl border border-transparent hover:border-cyan-400/20 transition-all group cursor-pointer">
                                    <div className="flex items-center space-x-3">
                                        <Target className="w-5 h-5 text-cyan-400" />
                                        <span className="text-sm font-bold text-slate-300 group-hover:text-white uppercase tracking-tight">{item}</span>
                                    </div>
                                    <div className="w-10 h-5 bg-cyan-400 rounded-full relative">
                                        <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>


                </div>
            </div>
        </div>
    );
};

export default UploadPage;
