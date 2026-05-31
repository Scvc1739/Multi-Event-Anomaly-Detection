import { useState } from 'react';

export const useDetection = () => {
    const [isProcessing, setIsProcessing] = useState(false);
    const [results, setResults] = useState(null);

    const runDetection = async (videoId) => {
        setIsProcessing(true);
        // Simulate model inference time
        await new Promise(resolve => setTimeout(resolve, 3000));
        setResults({
            anomalies: [
                { type: 'Movement', confidence: 0.98, time: '00:15' }
            ]
        });
        setIsProcessing(false);
    };

    return { runDetection, isProcessing, results };
};
