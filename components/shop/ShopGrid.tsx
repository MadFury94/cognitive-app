'use client';

import { useState } from 'react';
import { ShoppingCart, Phone } from 'lucide-react';

interface Product {
    name: string;
    price: number;
    image: string;
    category: string;
}

const products: Product[] = [
    { name: '12 Disney Mini Story Books', price: 17500, image: '/cogniskills/12 Disney Mini Story Books-17500.jpeg', category: 'Books' },
    { name: 'Alphabet and Number Blocks', price: 11500, image: '/cogniskills/Alphabet and Number Blocks-11500.jpeg', category: 'Blocks & Building' },
    { name: 'Alphabet Blocks', price: 11500, image: '/cogniskills/Alphabet Blocks-11500.jpeg', category: 'Blocks & Building' },
    { name: 'Alphabet Colouring Book', price: 4800, image: '/cogniskills/Alphabet Colouring Book-4800.jpeg', category: 'Books' },
    { name: 'Alphabet Flash Cards', price: 5250, image: '/cogniskills/Alphabet Flash Cards-5250.jpeg', category: 'Flash Cards' },
    { name: 'Anima Clip Box', price: 12500, image: '/cogniskills/Anima Clip Box-12500.jpeg', category: 'Games & Puzzles' },
    { name: 'Animal Puzzle', price: 2000, image: '/cogniskills/Animal puzzle-2000.jpeg', category: 'Games & Puzzles' },
    { name: 'Animal Puzzle (Set 2)', price: 2000, image: '/cogniskills/Animal Puzzle2-2000.jpeg', category: 'Games & Puzzles' },
    { name: 'Arithmetic Cup', price: 15250, image: '/cogniskills/Arithmetic Cup-15250.jpeg', category: 'Maths & Numbers' },
    { name: 'Baby Book', price: 2500, image: '/cogniskills/Baby Book-2500.jpeg', category: 'Books' },
    { name: 'Ben 10 Building Blocks (60 pcs)', price: 7500, image: '/cogniskills/Ben 10 Building Blocks (60 pcs)-7500.jpeg', category: 'Blocks & Building' },
    { name: 'Ben 10 Building Blocks (80 pcs)', price: 9800, image: '/cogniskills/Ben 10 Building Blocks (80 pcs)-9800.jpeg', category: 'Blocks & Building' },
    { name: 'Block Building Blocks', price: 11650, image: '/cogniskills/Block Building Blocks-11650.jpeg', category: 'Blocks & Building' },
    { name: 'Building Blocks (500 pieces)', price: 18000, image: '/cogniskills/Building Blocks (500 pieces)-18000.jpeg', category: 'Blocks & Building' },
    { name: 'Card Reader', price: 9500, image: '/cogniskills/Card Reader-9500.jpeg', category: 'Learning Aids' },
    { name: 'Cartoon Character School Bag with Pencil Case', price: 15000, image: '/cogniskills/Cartoon Character School Bag with Pencil Case-15000.jpeg', category: 'School Supplies' },
    { name: 'Chess Junior', price: 5600, image: '/cogniskills/Chess Junior-5600.jpeg', category: 'Games & Puzzles' },
    { name: 'Diversity Music Pad', price: 11800, image: '/cogniskills/Diversity Music Pad-11800.jpeg', category: 'Learning Aids' },
    { name: 'Egg and Spoon Game', price: 12500, image: '/cogniskills/Egg and Spoon  Game-12500.jpeg', category: 'Games & Puzzles' },
    { name: 'Finger Counting Blocks', price: 12000, image: '/cogniskills/Finger Counting Blocks-12000.jpeg', category: 'Maths & Numbers' },
    { name: 'Fish Find Directions', price: 12850, image: '/cogniskills/Fish Find Directions-12850.jpeg', category: 'Games & Puzzles' },
    { name: 'Four Colour Beads Maze', price: 9500, image: '/cogniskills/Four Colour Beads Maze-9500.jpeg', category: 'Games & Puzzles' },
    { name: 'Hopscotch Kiddies Game', price: 9000, image: '/cogniskills/Hopscotch Kiddies Game-9000.jpeg', category: 'Games & Puzzles' },
    { name: 'Kiddies Play Pad', price: 13500, image: '/cogniskills/Kiddies Play Pad-13500.jpeg', category: 'Learning Aids' },
    { name: 'LCD Panel Writing Tablet', price: 10800, image: '/cogniskills/LCD Panel Writing Tablet-10800.jpeg', category: 'Learning Aids' },
    { name: 'Lunch Bag', price: 10250, image: '/cogniskills/Lunch Bag-10250.jpeg', category: 'School Supplies' },
    { name: 'Magnetic Letters Box (Set 1)', price: 23500, image: '/cogniskills/Magnetic Letters Box-23500.jpeg', category: 'Learning Aids' },
    { name: 'Magnetic Letters Box (Set 2)', price: 23500, image: '/cogniskills/Magnetic Letters Box-2-23500.jpeg', category: 'Learning Aids' },
    { name: 'Math Intelligence Box', price: 15000, image: '/cogniskills/Math Intelligence Box-15000.jpeg', category: 'Maths & Numbers' },
    { name: 'Modelling Clay', price: 4800, image: '/cogniskills/Modelling Clay-4800.jpeg', category: 'Creative & Art' },
    { name: 'My Alphabet Workbook', price: 4800, image: '/cogniskills/My Alphabet Workbook-4800.jpeg', category: 'Books' },
    { name: 'Nelly Bold Building Blocks', price: 11650, image: '/cogniskills/Nelly Bold Building Blocks-11650.jpeg', category: 'Blocks & Building' },
    { name: 'Number Flash Cards', price: 5250, image: '/cogniskills/Number Flash cardsN5250.jpeg', category: 'Flash Cards' },
    { name: 'Nuts and Bolts', price: 9500, image: '/cogniskills/Nuts and Bolts-9500.jpeg', category: 'Games & Puzzles' },
    { name: 'Occupational & Communication Flash Cards', price: 8000, image: '/cogniskills/Occupational  & Communication Flash Cards-8000.jpeg', category: 'Flash Cards' },
    { name: 'Sank Magic Copy Book', price: 8000, image: '/cogniskills/Sank Magic Copy Book-8000.jpeg', category: 'Books' },
    { name: 'Spelling Game', price: 14500, image: '/cogniskills/Spelling Game-14500.jpeg', category: 'Games & Puzzles' },
    { name: 'Toilet Training Visual Chart', price: 12500, image: '/cogniskills/Toilet Training Visual Chart-12500.jpeg', category: 'Learning Aids' },
    { name: 'Toy Story Music Pad', price: 11800, image: '/cogniskills/Toy Story Music Pad-11800.jpeg', category: 'Learning Aids' },
    { name: 'Trace Digit Workbook', price: 5700, image: '/cogniskills/Trace Digit Workbook-5700.jpeg', category: 'Books' },
    { name: 'WH-Question Cards', price: 9500, image: '/cogniskills/WH-Question Cards-9500.jpeg', category: 'Flash Cards' },
    { name: 'Wooden Lower Case Board', price: 11500, image: '/cogniskills/Wooden Lower Case Board-11500.jpeg', category: 'Learning Aids' },
    { name: 'Wooden Number Board', price: 11500, image: '/cogniskills/Wooden Number board -11500.jpeg', category: 'Maths & Numbers' },
    { name: 'Wooden Shapes Board', price: 11500, image: '/cogniskills/Wooden Shapes Board-11500.jpeg', category: 'Learning Aids' },
    { name: 'Wooden Uppercase Board', price: 11500, image: '/cogniskills/Wooden Uppercase board-11500.jpeg', category: 'Learning Aids' },
    { name: 'Word Search Puzzle Book', price: 4800, image: '/cogniskills/Word Search Puzzle Book-4800.jpeg', category: 'Books' },
];

const categories = ['All', ...Array.from(new Set(products.map(p => p.category))).sort()];

function formatPrice(price: number) {
    return '₦' + price.toLocaleString('en-NG');
}

function whatsappLink(productName: string, price: number) {
    const msg = encodeURIComponent(`Hello Cogniskills, I'd like to order: ${productName} (${formatPrice(price)})`);
    return `https://wa.me/2348038586878?text=${msg}`;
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

                {/* Search + filter bar */}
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

                {/* Count */}
                <p className="text-sm text-gray-500 mb-6">
                    {filtered.length} {filtered.length === 1 ? 'product' : 'products'}
                </p>

                {/* Grid */}
                {filtered.length === 0 ? (
                    <p className="text-center text-gray-400 py-16">No products found.</p>
                ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
                        {filtered.map(product => (
                            <div
                                key={product.name}
                                className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col group"
                            >
                                {/* Image */}
                                <div className="aspect-square bg-gray-50 overflow-hidden">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                        loading="lazy"
                                    />
                                </div>

                                {/* Info */}
                                <div className="p-4 flex flex-col flex-grow">
                                    <span className="text-xs font-semibold text-brand-600 uppercase tracking-wide mb-1">
                                        {product.category}
                                    </span>
                                    <h3 className="text-sm font-bold text-gray-900 leading-snug mb-2 flex-grow">
                                        {product.name}
                                    </h3>
                                    <p className="text-lg font-bold text-gray-900 mb-3">
                                        {formatPrice(product.price)}
                                    </p>
                                    <a
                                        href={whatsappLink(product.name, product.price)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center gap-2 w-full py-2.5 px-3 bg-green-500 hover:bg-green-600 text-white text-sm font-bold rounded-xl transition-colors"
                                    >
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                        </svg>
                                        Order on WhatsApp
                                    </a>
                                </div>
                            </div>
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
                        <a
                            href="tel:08038586878"
                            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-full transition-colors"
                        >
                            Call us
                        </a>
                        <a
                            href="https://wa.me/2348038586878"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-bold rounded-full transition-colors"
                        >
                            WhatsApp us
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
