
import { motion } from 'framer-motion';
import { ShoppingCart, RefreshCw, Trash2, Zap, Edit } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import iconLollipop from '../assets/icon-lollipop.png';
import iconChocolate from '../assets/icon-chocolate.png';
import iconGummy from '../assets/icon-gummy.png';

// Co-authored-by: Antigravity <AI@users.noreply.github.com>

// Helper to pick image based on category or name
const getSweetImage = (name, category) => {
    const n = name.toLowerCase();
    const c = category.toLowerCase();
    if (n.includes('chocolate') || c.includes('chocolate')) return iconChocolate;
    if (n.includes('gummy') || c.includes('gummy') || n.includes('bear')) return iconGummy;
    return iconLollipop; // default
}

const SweetCard = ({ sweet, onPurchase, onRestock, onDelete, onEdit }) => {
    const { user } = useAuth();
    const isAdmin = user?.role === 'admin';
    const isOutOfStock = sweet.quantity === 0;
    const imageSrc = getSweetImage(sweet.name, sweet.category);

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="glass-card p-4 flex flex-col gap-4 relative overflow-hidden group border border-white/5 hover:border-pink-500/30 shadow-2xl shadow-black/20"
        >
            {/* Background glow effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="absolute top-0 right-0 z-10">
                <div className={`px-4 py-1.5 rounded-bl-xl backdrop-blur-md text-xs font-bold font-mono tracking-wider ${isOutOfStock
                    ? 'bg-red-500/20 text-red-400 border-l border-b border-red-500/20'
                    : 'bg-emerald-500/20 text-emerald-400 border-l border-b border-emerald-500/20'
                    }`}>
                    {isOutOfStock ? 'SOLD OUT' : `${sweet.quantity} LEFT`}
                </div>
            </div>

            <div className="h-48 w-full rounded-2xl bg-gradient-to-b from-white/5 to-transparent flex items-center justify-center relative overflow-hidden group-hover:bg-white/5 transition-colors duration-500">
                <motion.img
                    src={imageSrc}
                    alt={sweet.name}
                    className="w-32 h-32 object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]"
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                />
                {/* Shiny overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 skew-x-12 translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-in-out" />
            </div>

            <div className="flex flex-col flex-grow relative z-10">
                <div className="flex justify-between items-start mb-1">
                    <h3 className="text-xl font-bold text-white group-hover:text-pink-300 transition-colors">{sweet.name}</h3>
                    <span className="bg-white/10 px-2 py-1 rounded-lg text-sm font-bold text-pink-300">${sweet.price}</span>
                </div>
                <p className="text-sm text-slate-400 font-light mb-4">{sweet.category}</p>

                <div className="mt-auto pt-4 border-t border-white/5">
                    {isAdmin ? (
                        <div className="col-span-2 grid grid-cols-3 gap-2">
                            <button
                                onClick={() => onEdit(sweet)}
                                className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 hover:scale-105 active:scale-95 transition-all text-sm font-semibold"
                            >
                                <Edit className="w-4 h-4" /> Edit
                            </button>
                            <button
                                onClick={() => onRestock(sweet)}
                                className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 hover:scale-105 active:scale-95 transition-all text-sm font-semibold"
                            >
                                <RefreshCw className="w-4 h-4" /> Restock
                            </button>
                            <button
                                onClick={() => onDelete(sweet.id)}
                                className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500/20 hover:scale-105 active:scale-95 transition-all text-sm font-semibold"
                            >
                                <Trash2 className="w-4 h-4" /> Delete
                            </button>
                        </div>
                    ) : (
                        <button
                            onClick={() => onPurchase(sweet.id)}
                            disabled={isOutOfStock}
                            className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition-all transform duration-300 ${isOutOfStock
                                ? 'bg-slate-800 text-slate-600 cursor-not-allowed'
                                : 'bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white shadow-lg shadow-pink-500/25 hover:shadow-pink-500/40 hover:-translate-y-1 active:scale-95'
                                }`}
                        >
                            {isOutOfStock ? (
                                <span>Out of Stock</span>
                            ) : (
                                <>
                                    <ShoppingCart className="w-4 h-4" />
                                    <span>Buy Now</span>
                                </>
                            )}
                        </button>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

export default SweetCard;
