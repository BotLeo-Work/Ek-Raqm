import { motion } from 'framer-motion';
import { ShoppingBag, Star, Heart, Eye } from 'lucide-react';
import ProductShowcase from '../sections/ProductShowcase';
import BarakahBox from '../sections/BarakahBox';

const products = [
    {
        id: 1,
        name: 'Islamic Finance Workbook',
        description: 'Interactive workbook for ages 6-12',
        price: 29.99,
        rating: 4.9,
        reviews: 128,
        image: '/workbook.jpg',
        badge: 'Best Seller',
    },
    {
        id: 2,
        name: 'Barakah Box - Starter',
        description: 'Complete learning kit for beginners',
        price: 49.99,
        rating: 5.0,
        reviews: 256,
        image: '/barakah-box.jpg',
        badge: 'Popular',
    },
    {
        id: 3,
        name: 'Family Learning Bundle',
        description: 'Activities for the whole family',
        price: 79.99,
        rating: 4.8,
        reviews: 89,
        image: '/family-learning.jpg',
        badge: 'New',
    },
    {
        id: 4,
        name: 'Money Jar Set',
        description: 'Save, Spend, Give - Teaching kit',
        price: 34.99,
        rating: 4.7,
        reviews: 64,
        image: '/mother-child-money.jpg',
        badge: null,
    },
];

const categories = [
    'All Products',
    'Workbooks',
    'Activity Kits',
    'Bundles',
    'Digital Resources',
];

const ShopPage = () => {
    return (
        <main id="shop" className="pt-24">
            {/* Shop Hero */}
            <section className="section-padding py-16 lg:py-24 bg-gradient-to-b from-cream to-white">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-12"
                    >
                        <span className="inline-block px-4 py-2 bg-gold/10 text-gold rounded-full text-sm font-medium mb-6">
                            Shop Our Collection
                        </span>
                        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-emerald-900 mb-6">
                            Faith-Based <span className="text-gradient-gold">Learning Resources</span>
                        </h1>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Discover our carefully curated collection of Islamic financial literacy materials
                            designed to make learning engaging and meaningful for children.
                        </p>
                    </motion.div>

                    {/* Category Filters */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="flex flex-wrap justify-center gap-3 mb-12"
                    >
                        {categories.map((category, index) => (
                            <button
                                key={category}
                                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${index === 0
                                        ? 'bg-gradient-to-r from-[#E5A853] to-[#D4943D] text-white shadow-md'
                                        : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Products Grid */}
            <section className="section-padding py-16 bg-white">
                <div className="max-w-6xl mx-auto">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {products.map((product, index) => (
                            <motion.div
                                key={product.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group bg-cream rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300"
                            >
                                {/* Product Image */}
                                <div className="relative aspect-square bg-gray-100 overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/10 to-gold/10" />
                                    {product.badge && (
                                        <span className="absolute top-3 left-3 px-3 py-1 bg-gold text-white text-xs font-medium rounded-full">
                                            {product.badge}
                                        </span>
                                    )}
                                    <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gold hover:text-white transition-colors">
                                            <Heart className="w-4 h-4" />
                                        </button>
                                        <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gold hover:text-white transition-colors">
                                            <Eye className="w-4 h-4" />
                                        </button>
                                    </div>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-24 h-24 bg-emerald-900/20 rounded-full flex items-center justify-center">
                                            <ShoppingBag className="w-10 h-10 text-emerald-900/50" />
                                        </div>
                                    </div>
                                </div>

                                {/* Product Info */}
                                <div className="p-5">
                                    <div className="flex items-center gap-1 mb-2">
                                        <Star className="w-4 h-4 fill-gold text-gold" />
                                        <span className="text-sm font-medium text-gray-700">{product.rating}</span>
                                        <span className="text-sm text-gray-400">({product.reviews})</span>
                                    </div>
                                    <h3 className="font-semibold text-emerald-900 mb-1 group-hover:text-gold transition-colors">
                                        {product.name}
                                    </h3>
                                    <p className="text-sm text-gray-500 mb-3">{product.description}</p>
                                    <div className="flex items-center justify-between">
                                        <span className="text-lg font-bold text-emerald-900">${product.price}</span>
                                        <button className="px-4 py-2 bg-emerald-900 text-white text-sm font-medium rounded-full hover:bg-gold transition-colors duration-300">
                                            Add to Cart
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <ProductShowcase />
            <BarakahBox />
        </main>
    );
};

export default ShopPage;
