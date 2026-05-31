import React from 'react';
import { twMerge } from 'tailwind-merge';

const Card = ({ children, className = '', noPadding = false }) => {
    return (
        <div className={twMerge(`glass-card ${noPadding ? '' : 'p-6'}`, className)}>
            {children}
        </div>
    );
};

export default Card;
