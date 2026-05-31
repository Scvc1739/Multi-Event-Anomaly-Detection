import { useState } from 'react';
import { api } from '../services/api';

export const useUpload = () => {
    const [isUploading, setIsUploading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [analysisResult, setAnalysisResult] = useState(null);

    const uploadVideo = async (file) => {
        setIsUploading(true);
        setProgress(10); // Start artificial progress loop

        // Fake progress incrementer while waiting for large backend requests
        const progressInterval = setInterval(() => {
            setProgress(prev => {
                if (prev < 85) return prev + Math.random() * 5;
                return prev;
            });
        }, 500);

        try {
            const response = await api.uploadVideo(file);
            clearInterval(progressInterval);
            setProgress(100);
            setAnalysisResult(response.record); // Extract Mongo document

            // Keep UI at 100% just a moment before resolving
            await new Promise(res => setTimeout(res, 800));
        } catch (e) {
            console.error(e);
            clearInterval(progressInterval);
            setProgress(0);
            alert("Failed to analyze video. Is the backend server running?");
        } finally {
            setIsUploading(false);
        }
    };

    return { uploadVideo, isUploading, progress, analysisResult };
};
