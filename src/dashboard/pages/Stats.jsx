import React, { useState, useEffect } from 'react';

const Stats = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch all products for realistic stats calculation
        fetch('https://fakestoreapi.com/products')
            .then(res => res.json())
            .then(data => {
                setProducts(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch products:", err);
                setLoading(false);
            });
    }, []);

    // Calculate Dynamic Metrics
    const inventoryCount = products.length;
    const avgRating = products.length > 0
        ? (products.reduce((acc, p) => acc + p.rating.rate, 0) / products.length).toFixed(1)
        : '0.0';
    const totalValue = products.reduce((acc, p) => acc + p.price, 0).toLocaleString();
    const highRated = products.filter(p => p.rating.count > 100).length;

    const metrics = [
        { label: 'Total Stock', value: `${inventoryCount} Items`, growth: `+${Math.floor(Math.random() * 10)}%`, color: 'indigo' },
        { label: 'Avg Rating', value: `${avgRating} / 5.0`, growth: '+0.2%', color: 'emerald' },
        { label: 'Total Equity', value: `$${totalValue}`, growth: '+2.4%', color: 'rose' },
        { label: 'Hot Deals', value: `${highRated} Active`, growth: '+15%', color: 'amber' },
    ];

    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Quick Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-left">
                {metrics.map((metric, i) => (
                    <div key={i} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
                        <p className="text-slate-400 text-[10px] uppercase font-bold tracking-widest leading-none">{metric.label}</p>
                        <div className="flex items-baseline justify-between mt-2">
                            <h3 className="text-xl font-bold text-slate-800">{metric.value}</h3>
                            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${metric.growth.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                                }`}>
                                {metric.growth}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Products Section */}
            <div className="space-y-6 text-left">
                <div className="flex items-center justify-between">
                    <h4 className="text-lg font-bold text-slate-800 tracking-tight">Marketplace Analytics (FakeStore API)</h4>
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest cursor-default hover:text-indigo-600 transition-colors">Real-time Data</span>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
                        {[...Array(3)].map((_, i) => (
                            <div key={i} className="h-48 bg-slate-50 border border-slate-100 rounded-2xl"></div>
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {products.slice(0, 6).map(product => (
                            <div key={product.id} className="group bg-white p-4 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all duration-300">
                                <div className="relative aspect-video bg-slate-50 rounded-xl mb-4 overflow-hidden flex items-center justify-center p-4">
                                    <div className="absolute top-2 right-2 px-2 py-1 bg-white/80 backdrop-blur-md rounded-lg shadow-sm border border-slate-100 z-10">
                                        <div className="flex items-center gap-1">
                                            <span className="text-amber-400 text-[10px]">★</span>
                                            <span className="text-slate-700 text-[10px] font-bold">{product.rating.rate}</span>
                                        </div>
                                    </div>
                                    <img
                                        src={product.image}
                                        alt={product.title}
                                        className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between items-start gap-2">
                                        <h5 className="text-sm font-bold text-slate-700 line-clamp-1 group-hover:text-indigo-600 transition-colors" title={product.title}>
                                            {product.title}
                                        </h5>
                                        <span className="text-indigo-600 text-sm font-black whitespace-nowrap">${product.price}</span>
                                    </div>
                                    <p className="text-slate-400 text-[10px] font-semibold uppercase tracking-wider">{product.category}</p>
                                    <div className="flex items-center justify-between pt-2 border-t border-slate-50 mt-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                                        <button className="text-[10px] font-bold text-slate-400 hover:text-slate-600 transition-colors">Details</button>
                                        <button className="bg-slate-900 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg hover:shadow-lg transition-all active:scale-95">Edit Stock</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Stats;
