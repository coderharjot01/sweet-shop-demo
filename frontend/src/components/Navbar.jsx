
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, User, Candy, Shield } from 'lucide-react';

// Co-authored-by: Antigravity <AI@users.noreply.github.com>

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
            <div className="max-w-7xl mx-auto">
                <div className="glass-card px-6 py-3 flex justify-between items-center rounded-2xl border border-white/10 shadow-2xl bg-dark-card/70 backdrop-blur-xl">
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className="p-2.5 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl group-hover:rotate-12 transition-transform duration-300 shadow-lg shadow-pink-500/20">
                            <Candy className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xl font-bold tracking-tight text-white group-hover:text-pink-300 transition-colors">
                            SweetShop
                        </span>
                    </Link>

                    <div className="flex items-center gap-6">
                        {user ? (
                            <>
                                {user.role === 'admin' && (
                                    <Link to="/admin" className="flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-pink-400 transition-colors bg-white/5 px-3 py-1.5 rounded-lg border border-transparent hover:border-pink-500/20">
                                        <Shield className="w-4 h-4" />
                                        <span>Admin Panel</span>
                                    </Link>
                                )}
                                <div className="h-6 w-px bg-white/10 mx-2" />
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center gap-2 text-slate-300 text-sm">
                                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-slate-700 to-slate-600 flex items-center justify-center border border-white/10">
                                            <User className="w-4 h-4" />
                                        </div>
                                        <span className="capitalize font-medium hidden sm:block">{user.username}</span>
                                    </div>
                                    <button
                                        onClick={handleLogout}
                                        className="p-2 hover:bg-red-500/10 rounded-lg text-slate-400 hover:text-red-400 transition-all border border-transparent hover:border-red-500/20"
                                        title="Logout"
                                    >
                                        <LogOut className="w-4 h-4" />
                                    </button>
                                </div>
                            </>
                        ) : (
                            <Link to="/login" className="btn-primary py-2 px-6 text-sm flex items-center gap-2">
                                <User className="w-4 h-4" />
                                Sign In
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
