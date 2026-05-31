import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Cpu, Mail, KeyRound, User as UserIcon, ArrowRight } from 'lucide-react';

const SignupPage = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSignup = (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Get existing users
        const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');

        // Check if user exists
        if (users.find(u => u.email === email)) {
            setTimeout(() => {
                setError('Email already registered. Try logging in.');
                setLoading(false);
            }, 800);
            return;
        }

        // Add new user
        users.push({ name, email, password });
        localStorage.setItem('registeredUsers', JSON.stringify(users));

        // Simulate secure creation delay before pushing to login
        setTimeout(() => {
            setLoading(false);
            navigate('/login', { state: { message: 'Registration successful! Please login.' } });
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-[#0A0D14] flex flex-col justify-center items-center p-4 relative overflow-hidden text-slate-200 font-sans">
            {/* Abstract Background Effects */}
            <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="w-full max-w-md relative z-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <div className="text-center mb-8">
                    {/* Centered Logo Icon */}
                    <div className="flex items-center justify-center mb-10 animate-in fade-in zoom-in duration-1000">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-400 to-indigo-500 flex items-center justify-center shadow-glow-cyan text-white transform hover:rotate-12 transition-transform">
                            <Cpu className="w-8 h-8" />
                        </div>
                    </div>

                    <p className="text-slate-400 text-sm">Register your clearance to use Anomaly Intelligence nodes.</p>
                </div>

                <div className="bg-[#151921]/90 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
                    {error && (
                        <div className="mb-6 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold text-center animate-in fade-in zoom-in duration-300">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSignup} className="space-y-5">
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-1">Name</label>
                            <div className="relative">
                                <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                <input
                                    type="text"
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full bg-black/50 border border-white/5 rounded-xl py-3.5 pl-12 pr-4 text-white focus:outline-none focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/50 transition-all font-medium placeholder-slate-600"
                                    placeholder="Enter name"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-1">Email</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                <input
                                    type="email"
                                    autoComplete="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-black/50 border border-white/5 rounded-xl py-3.5 pl-12 pr-4 text-white focus:outline-none focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/50 transition-all font-medium placeholder-slate-600"
                                    placeholder="admin@gmail.com"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-1">Enter strong password</label>
                            <div className="relative">
                                <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                <input
                                    type="password"
                                    autoComplete="new-password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-black/50 border border-white/5 rounded-xl py-3.5 pl-12 pr-4 text-white focus:outline-none focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/50 transition-all font-medium placeholder-slate-600"
                                    placeholder="••••••••••••"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-cyan-400 hover:bg-cyan-300 text-slate-900 font-bold py-3.5 rounded-xl shadow-glow-cyan transition-all flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed group mt-2 h-[52px]"
                        >
                            {loading ? (
                                <span className="flex items-center">
                                    <div className="w-5 h-5 border-2 border-slate-900/30 border-t-slate-900 rounded-full animate-spin mr-3" />
                                    Synchronizing...
                                </span>
                            ) : (
                                <span className="flex items-center uppercase tracking-widest">
                                    Sign Up
                                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                                </span>
                            )}
                        </button>
                    </form>
                </div>

                <p className="text-center text-xs text-slate-500 mt-8 font-medium">
                    Already have access?
                    <span className="ml-2"><Link to="/login" className="text-cyan-400 hover:text-cyan-300 font-bold underline transition-colors">Sign In</Link></span>
                </p>
            </div>
        </div>
    );
};


export default SignupPage;
