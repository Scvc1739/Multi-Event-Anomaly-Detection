export const formatTimestamp = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

export const getConfidenceBadgeColor = (confidence) => {
    if (confidence > 0.9) return 'text-red-500 bg-red-500/10';
    if (confidence > 0.7) return 'text-amber-500 bg-amber-500/10';
    return 'text-emerald-500 bg-emerald-500/10';
};
