
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Candy, ArrowRight, Sparkles } from 'lucide-react';
import iconLollipop from '../assets/icon-lollipop.png';

// Co-authored-by: Antigravity <AI@users.noreply.github.com>

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [isAdminRegister, setIsAdminRegister] = useState(false);
    const [error, setError] = useState('');
    const { login, register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            if (isLogin) {
                await login(username, password);
            } else {
                await register(username, password, isAdminRegister ? "admin" : "user");
                await login(username, password);
            }
            navigate('/');
        } catch (err) {
            setError('Authentication failed. Check credentials or try again.');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-dark-bg relative overflow-hidden p-4">
            {/* Background Decor */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-pink-900/20 via-dark-bg to-dark-bg" />

            {/* Floating Background Icons */}
            <motion.img
                src={iconLollipop}
                className="absolute top-20 left-20 w-32 h-32 opacity-20 blur-sm mix-blend-screen pointer-events-none"
                animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
                transition={{ duration: 8, repeat: Infinity }}
            />

            <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-[420px] glass-card p-8 md:p-10 relative z-10 border border-white/10 shadow-2xl bg-dark-card/60 backdrop-blur-xl"
            >
                <div className="text-center mb-8">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                        className="w-16 h-16 mx-auto bg-gradient-to-tr from-pink-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-pink-500/30 rotate-3"
                    >
                        <Candy className="w-8 h-8 text-white" />
                    </motion.div>
                    <h2 className="text-3xl font-extrabold text-white mb-2">
                        {isLogin ? 'Welcome Back' : 'Join the Club'}
                    </h2>
                    <p className="text-slate-400">
                        {isLogin ? 'Enter your details to access your treats.' : 'Start your sweet journey today.'}
                    </p>
                </div>

                {error && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="mb-6 p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-sm flex items-center gap-2"
                    >
                        <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                        {error}
                    </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Username</label>
                        <input
                            type="text"
                            className="input-field bg-dark-bg/60 border-white/5 focus:bg-dark-bg transition-colors"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="e.g. candyman"
                            required
                        />
                    </div>
                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Password</label>
                        <input
                            type="password"
                            className="input-field bg-dark-bg/60 border-white/5 focus:bg-dark-bg transition-colors"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    {!isLogin && (
                        <label className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 cursor-pointer transition-colors border border-transparent hover:border-white/10 group">
                            <input
                                type="checkbox"
                                checked={isAdminRegister}
                                onChange={(e) => setIsAdminRegister(e.target.checked)}
                                className="w-4 h-4 rounded border-slate-600 text-pink-500 focus:ring-pink-500 bg-transparent"
                            />
                            <div className="flex flex-col">
                                <span className="text-sm font-medium text-slate-300 group-hover:text-white">Register as Admin</span>
                                <span className="text-xs text-slate-500">For demo purposes only</span>
                            </div>
                        </label>
                    )}

                    <button type="submit" className="w-full btn-primary py-3.5 flex items-center justify-center gap-2 group">
                        <span>{isLogin ? 'Sign In' : 'Create Account'}</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                </form>

                <div className="mt-8 text-center pt-6 border-t border-white/5">
                    <button
                        onClick={() => setIsLogin(!isLogin)}
                        className="text-slate-400 hover:text-white transition-colors text-sm font-medium flex items-center justify-center gap-2 mx-auto"
                    >
                        {isLogin ? "New to SweetShop? Create account" : 'Already have an account? Sign in'}
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
