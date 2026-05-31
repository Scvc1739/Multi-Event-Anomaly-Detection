import React from 'react';
import { twMerge } from 'tailwind-merge';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
    const base = "px-6 py-2.5 rounded-xl font-semibold transition-all active:scale-95 flex items-center justify-center shadow-md shadow-slate-200/50 hover:-translate-y-0.5";
    const variants = {
        primary: "bg-primary text-white hover:bg-cyan-600 hover:shadow-cyan-500/20",
        secondary: "bg-secondary text-white hover:bg-indigo-700 hover:shadow-indigo-500/20",
        danger: "bg-accent text-white hover:bg-red-600 hover:shadow-red-500/20",
        outline: "bg-white border text-slate-700 hover:border-primary hover:text-primary",
    };

    return (
        <button className={twMerge(base, variants[variant], className)} {...props}>
            {children}
        </button>
    );
};

export default Button;
