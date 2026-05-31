import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { Cpu, Lock, Mail, ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react';

const LoginPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    
    // Check for messages from navigation state (like from signup)
    const successMessage = location.state?.message;

    const handleLogin = (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Get registered users from localStorage
        const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
        
        // Find matching user
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            // Store user name and email for isolation
            localStorage.setItem('userName', user.name);
            localStorage.setItem('userEmail', user.email);
            
            // Simulate secure authentication delay
            setTimeout(() => {
                navigate('/dashboard');
            }, 1200);
        } else {
            // Handle failure
            setTimeout(() => {
                setError('Invalid credentials. Ensure you have signed up first.');
                setLoading(false);
            }, 1000);
        }
    };

    return (
        <div className="min-h-screen bg-[#0A0D14] flex flex-col justify-center items-center p-4 relative overflow-hidden text-slate-200 font-sans">
            {/* Abstract Background Effects */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-700/20 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-700/20 rounded-full blur-[100px] pointer-events-none" />

            <div className="w-full max-w-md relative z-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <div className="text-center mb-8">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-400 to-indigo-500 flex items-center justify-center shadow-glow-cyan mx-auto mb-6 text-white transform hover:rotate-12 transition-transform">
                        <Cpu className="w-8 h-8" />
                    </div>
                    <h2 className="text-3xl font-black text-white tracking-tight mb-2">Welcome Back</h2>
                    <p className="text-slate-400 text-sm">Sign in to access secure neural networks.</p>
                </div>

                <div className="bg-[#151921]/90 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
                    {successMessage && !error && (
                        <div className="mb-6 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold flex items-center animate-in fade-in zoom-in duration-300">
                            <CheckCircle2 className="w-4 h-4 mr-2" />
                            {successMessage}
                        </div>
                    )}

                    {error && (
                        <div className="mb-6 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold flex items-center animate-in fade-in zoom-in duration-300">
                            <AlertCircle className="w-4 h-4 mr-2" />
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-1">Secure ID / Email</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                <input
                                    type="email"
                                    autoComplete="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-black/50 border border-white/5 rounded-xl py-3.5 pl-12 pr-4 text-white focus:outline-none focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/50 transition-all font-medium placeholder-slate-600"
                                    placeholder="admin@sentient.ai"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center ml-1">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Clearance Key</label>
                                <a href="#" className="text-[10px] font-bold text-cyan-400 hover:text-cyan-300">Forgot?</a>
                            </div>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                <input
                                    type="password"
                                    autoComplete="current-password"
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
                            className="w-full bg-cyan-400 hover:bg-cyan-300 text-slate-900 font-bold py-3.5 rounded-xl shadow-glow-cyan transition-all flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed group mt-4 h-[52px]"
                        >
                            {loading ? (
                                <span className="flex items-center">
                                    <div className="w-5 h-5 border-2 border-slate-900/30 border-t-slate-900 rounded-full animate-spin mr-3" />
                                    Authenticating Node...
                                </span>
                            ) : (
                                <span className="flex items-center">
                                    Login
                                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                                </span>
                            )}
                        </button>
                    </form>
                </div>

                <div className="text-center space-y-4 py-8">
                    <p className="text-xs text-slate-500 font-medium">
                        New operator?
                        <span className="ml-2"><Link to="/signup" className="text-cyan-400 hover:text-cyan-300 font-bold underline transition-colors">Request Access</Link></span>
                    </p>
                    <Link to="/" className="text-cyan-500/70 hover:text-cyan-400 text-xs font-semibold transition-colors block">Return to Homepage</Link>
                </div>
            </div>
        </div>
    );
};


export default LoginPage;
