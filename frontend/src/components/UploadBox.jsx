import React, { useRef } from 'react';
import { FileText } from 'lucide-react';

const UploadBox = ({ onFileSelect }) => {
    const fileInputRef = useRef(null);

    const handleBoxClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file && onFileSelect) {
            onFileSelect(file);
        }
    };

    return (
        <div
            onClick={handleBoxClick}
            className="border-2 border-dashed border-white/5 hover:border-cyan-500/30 hover:bg-cyan-500/[0.02] transition-all rounded-3xl p-20 flex flex-col items-center justify-center text-center bg-[#151921]/40 backdrop-blur-xl group cursor-pointer relative"
        >
            <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="video/*,image/*"
                onChange={handleFileChange}
            />
            <div className="w-16 h-16 bg-white/5 text-cyan-400 rounded-2xl flex items-center justify-center mb-10 shadow-sm border border-white/5 group-hover:scale-110 transition-transform group-hover:shadow-glow-cyan/20">
                <FileText className="w-8 h-8" />
            </div>
            <h3 className="text-3xl font-black text-white mb-3 tracking-tight">Drop footage here</h3>
            <p className="text-slate-500 mb-10 max-w-sm font-medium text-xs leading-relaxed uppercase tracking-widest opacity-60">
                MP4, AVI, or high-res JPG/PNG. Maximum file size: 2.5 GB per stream.
            </p>
            <button className="bg-cyan-400 hover:bg-cyan-300 text-slate-900 font-bold px-10 py-3.5 rounded-full shadow-lg shadow-cyan-500/10 transition-all font-sans text-sm tracking-tight transform hover:-translate-y-0.5">
                Upload Image or Video
            </button>
        </div>
    );
};

export default UploadBox;
