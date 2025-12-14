
import { useState, useEffect } from 'react';
import api from '../api';
import Layout from '../components/Layout';
import SweetCard from '../components/SweetCard';
import Hero from '../components/Hero';
import { Search, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

// Co-authored-by: Antigravity <AI@users.noreply.github.com>

const Dashboard = () => {
    const [sweets, setSweets] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);

    const fetchSweets = async () => {
        try {
            const endpoint = search ? `/api/sweets/search?q=${search}` : '/api/sweets/';
            const res = await api.get(endpoint);
            setSweets(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const delayDebounce = setTimeout(() => {
            fetchSweets();
        }, 300);
        return () => clearTimeout(delayDebounce);
    }, [search]);

    const handlePurchase = async (id) => {
        try {
            await api.post(`/api/sweets/${id}/purchase`);
            setSweets(prev => prev.map(s =>
                s.id === id ? { ...s, quantity: s.quantity - 1 } : s
            ));
        } catch (err) {
            alert(err.response?.data?.detail || "Purchase failed");
        }
    };

    return (
        <Layout>
            <Hero />

            <div className="max-w-2xl mx-auto mb-16 relative group z-30">
                <div className="absolute -inset-1 bg-gradient-to-r from-pink-600 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative flex items-center bg-dark-card rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                    <div className="pl-6 text-slate-400">
                        <Search className="w-5 h-5" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search for your cravings (e.g., Chocolate, Gummy)..."
                        className="w-full bg-transparent text-white px-4 py-4 outline-none placeholder:text-slate-500 font-light text-lg"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>

            <div className="flex items-center gap-2 mb-8 px-2">
                <Sparkles className="w-5 h-5 text-pink-400" />
                <h2 className="text-2xl font-bold text-white">Latest Arrivals</h2>
            </div>

            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-pink-500"></div>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {sweets.map((sweet) => (
                        <SweetCard
                            key={sweet.id}
                            sweet={sweet}
                            onPurchase={handlePurchase}
                        />
                    ))}
                    {sweets.length === 0 && (
                        <div className="col-span-full flex flex-col items-center justify-center h-64 text-center rounded-3xl border border-dashed border-white/10 bg-white/5">
                            <p className="text-xl font-light text-slate-400 mb-2">Oops! The sugar jar is empty.</p>
                            <p className="text-sm text-slate-500">Try searching for something else.</p>
                        </div>
                    )}
                </div>
            )}
        </Layout>
    );
};

export default Dashboard;
