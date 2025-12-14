import { useState, useEffect } from 'react';
import api from '../api';
import Layout from '../components/Layout';
import SweetCard from '../components/SweetCard';
import { Plus, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Co-authored-by: Antigravity <AI@users.noreply.github.com>

const AdminPanel = () => {
    const [sweets, setSweets] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState(null);
    const [formData, setFormData] = useState({ name: '', category: '', price: '', quantity: '' });

    const fetchSweets = async () => {
        try {
            const res = await api.get('/api/sweets/');
            setSweets(res.data);
        } catch (err) {
            console.error("Failed to fetch sweets", err);
        }
    };

    useEffect(() => {
        fetchSweets();
    }, []);

    const resetForm = () => {
        setFormData({ name: '', category: '', price: '', quantity: '' });
        setIsEditing(false);
        setEditId(null);
        setShowForm(false);
    };

    const handleEditClick = (sweet) => {
        setFormData({
            name: sweet.name,
            category: sweet.category,
            price: sweet.price,
            quantity: sweet.quantity
        });
        setIsEditing(true);
        setEditId(sweet.id);
        setShowForm(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleSaveSweet = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                ...formData,
                price: parseFloat(formData.price),
                quantity: parseInt(formData.quantity)
            };

            if (isEditing) {
                await api.put(`/api/sweets/${editId}`, payload);
            } else {
                await api.post('/api/sweets/', payload);
            }

            resetForm();
            fetchSweets();
        } catch (err) {
            alert(isEditing ? "Failed to update sweet" : "Failed to add sweet");
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this sweet?")) return;
        try {
            await api.delete(`/api/sweets/${id}`);
            setSweets(prev => prev.filter(s => s.id !== id));
        } catch (err) {
            alert("Failed to delete");
        }
    };

    const handleRestock = async (sweet) => {
        const amount = window.prompt(`Restock amount for ${sweet.name}:`, "10");
        if (!amount) return;
        try {
            const intAmount = parseInt(amount);
            if (isNaN(intAmount)) return;

            await api.post(`/api/sweets/${sweet.id}/restock`, { amount: intAmount });
            fetchSweets(); // Refresh to match server state
        } catch (err) {
            alert("Restock failed");
        }
    };

    return (
        <Layout>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">
                    Admin Dashboard
                </h1>
                <button
                    onClick={() => {
                        if (showForm) resetForm();
                        else setShowForm(true);
                    }}
                    className={`flex items-center gap-2 py-2 px-6 rounded-xl font-bold transition-all ${showForm
                            ? 'bg-red-500/10 text-red-400 hover:bg-red-500/20'
                            : 'bg-gradient-to-r from-pink-600 to-purple-600 text-white hover:from-pink-500 hover:to-purple-500 shadow-lg shadow-pink-500/30'
                        }`}
                >
                    {showForm ? <><X className="w-5 h-5" /> Cancel</> : <><Plus className="w-5 h-5" /> Add Sweet</>}
                </button>
            </div>

            <AnimatePresence>
                {showForm && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="glass-card p-6 mb-8 border border-pink-500/20 shadow-pink-500/5">
                            <h3 className="text-xl font-bold mb-6 text-white">
                                {isEditing ? 'Edit Sweet' : 'New Sweet Product'}
                            </h3>
                            <form onSubmit={handleSaveSweet} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Name</label>
                                    <input
                                        placeholder="e.g. Galaxy Bar"
                                        className="input-field"
                                        value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Category</label>
                                    <input
                                        placeholder="e.g. Chocolate"
                                        className="input-field list-none"
                                        list="categories"
                                        value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} required
                                    />
                                    <datalist id="categories">
                                        <option value="Chocolate" />
                                        <option value="Gummy" />
                                        <option value="Hard Candy" />
                                        <option value="Lollipop" />
                                    </datalist>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Price ($)</label>
                                    <input
                                        type="number" step="0.01" placeholder="0.00"
                                        className="input-field"
                                        value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Quantity</label>
                                    <input
                                        type="number" placeholder="0"
                                        className="input-field"
                                        value={formData.quantity} onChange={e => setFormData({ ...formData, quantity: e.target.value })} required
                                    />
                                </div>
                                <div className="md:col-span-2 flex justify-end gap-3 pt-4">
                                    <button
                                        type="button"
                                        onClick={resetForm}
                                        className="px-6 py-2 text-slate-400 hover:text-white transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn-primary py-2 px-8">
                                        {isEditing ? 'Update Product' : 'Save Product'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {sweets.map((sweet) => (
                    <SweetCard
                        key={sweet.id}
                        sweet={sweet}
                        onDelete={handleDelete}
                        onRestock={handleRestock}
                        onEdit={handleEditClick}
                    />
                ))}
            </div>
        </Layout>
    );
};

export default AdminPanel;
