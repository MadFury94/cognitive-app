'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Phone } from 'lucide-react';
import { products } from '@/lib/products';

const categories = ['All', ...Array.from(new Set(products.map(p => p.category))).sort()];

function formatPrice(price: number) {
    return '₦' + price.toLocaleString('en-NG');
}

export default function ShopGrid() {
    const [activeCategory, setActiveCategory] = useState('All');
    const [search, setSearch] = useState('');

    const filtered = products.filter(p => {
        const matchCat = activeCategory === 'All' || p.category === activeCategory;
        const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
        return matchCat && matchSearch;
    });

    return (
        <section className="py-16 lg:py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Search + filter */}
                <div className="mb-10 space-y-4">
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="w-full max-w-md px-4 py-2.5 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                    <div className="flex flex-wrap gap-2">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${activeCategory === cat
                                    ? 'bg-brand-600 text-white'
                                    : 'bg-gray-100 text-gray-600 hover:bg-brand-50 hover:text-brand-600'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                <p className="text-sm text-gray-500 mb-6">
                    {filtered.length} {filtered.length === 1 ? 'product' : 'products'}
                </p>

                {/* Grid */}
                {filtered.length === 0 ? (
                    <p className="text-center text-gray-400 py-16">No products found.</p>
                ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
                        {filtered.map(product => (
                            <Link
                                key={product.slug}
                                href={`/shop/${product.slug}`}
                                className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col group"
                            >
                                <div className="aspect-square bg-gray-50 overflow-hidden">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                        loading="lazy"
                                    />
                                </div>
                                <div className="p-4 flex flex-col flex-grow">
                                    <span className="text-xs font-semibold text-brand-600 uppercase tracking-wide mb-1">
                                        {product.category}
                                    </span>
                                    <h3 className="text-sm font-bold text-gray-900 leading-snug mb-2 flex-grow group-hover:text-brand-600 transition-colors">
                                        {product.name}
                                    </h3>
                                    <p className="text-lg font-bold text-gray-900 mb-3">
                                        {formatPrice(product.price)}
                                    </p>
                                    <span className="w-full py-2 px-3 border-2 border-brand-600 text-brand-600 group-hover:bg-brand-600 group-hover:text-white text-sm font-bold rounded-xl transition-colors text-center">
                                        View details
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}

                {/* Info banner */}
                <div className="mt-16 bg-gradient-to-br from-brand-50 to-amber-50 rounded-2xl p-8 text-center">
                    <Phone className="w-8 h-8 text-brand-600 mx-auto mb-3" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Need help choosing?</h3>
                    <p className="text-gray-600 mb-4 max-w-md mx-auto">
                        Our team can recommend the right materials based on your child's age, needs and developmental goals.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <a href="tel:08038586878" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-full transition-colors">
                            Call us
                        </a>
                        <a href="https://wa.me/2348038586878" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-bold rounded-full transition-colors">
                            WhatsApp us
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
