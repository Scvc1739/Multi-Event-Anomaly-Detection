import React from 'react';
import { twMerge } from 'tailwind-merge';

const EventBadge = ({ type, className = '' }) => {
    const styles = {
        Violence: 'bg-red-100 text-red-700 border-red-200',
        Theft: 'bg-orange-100 text-orange-700 border-orange-200',
        Crowd: 'bg-yellow-100 text-yellow-700 border-yellow-200',
        Traffic: 'bg-blue-100 text-blue-700 border-blue-200',
        Object: 'bg-purple-100 text-purple-700 border-purple-200',
    };

    const style = styles[type] || 'bg-slate-100 text-slate-700 border-slate-200';

    return (
        <span className={twMerge('px-3 py-1 rounded-full text-xs font-bold border tracking-wide uppercase', style, className)}>
            {type}
        </span>
    );
};

export default EventBadge;
