import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Star, Check } from 'lucide-react';
import barakahBox from '../assets/barakah-box-new.png';
import workbook from '../assets/workbook.jpg';

const ProductShowcase = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const products = [
    {
      name: 'The Barakah Box',
      subtitle: 'Complete Learning Kit',
      ageRange: 'Ages 4-9',
      description: 'A guided Ramadan learning experience for money habits & values. Includes activity books, savings jars, reward charts, and parent guide.',
      image: barakahBox,
      bgColor: 'bg-gradient-to-br from-gold/20 to-gold/5',
      badgeColor: 'bg-gold',
      features: [
        'Savings jars with labels',
        'Activity workbook',
        'Parent guidebook',
        'Reward stickers',
        'Progress charts',
      ],
      price: '£49.99',
      popular: true,
    },
    {
      name: 'Ramadan Money Workbook',
      subtitle: 'Digital + Print',
      ageRange: 'Ages 4-9',
      description: 'Stories and activities that build money habits through repetition. Perfect for daily Ramadan reflections and year-round learning.',
      image: workbook,
      bgColor: 'bg-gradient-to-br from-emerald-100 to-emerald-50',
      badgeColor: 'bg-emerald-600',
      features: [
        '30-day activity pages',
        'Islamic stories',
        'Coloring sections',
        'Reflection prompts',
        'Family discussions',
      ],
      price: '£24.99',
      popular: false,
    },
  ];

  return (
    <section ref={ref} id="products" className="relative py-20 lg:py-28 bg-cream overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-64 h-64 bg-emerald-100/50 rounded-full blur-3xl" />

      <div className="relative z-10 section-padding">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-gold font-medium text-sm uppercase tracking-wider mb-4 block">
            Our Products
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-emerald-900 mb-4">
            Our Learning Tools
          </h2>
          <p className="text-emerald-800/70 text-lg max-w-2xl mx-auto">
            Carefully designed resources that make learning about money engaging,
            meaningful, and rooted in Islamic values.
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {products.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
              className="group"
            >
              <div className={`relative rounded-3xl overflow-hidden ${product.bgColor} border border-emerald-100 h-full`}>
                {/* Popular Badge */}
                {product.popular && (
                  <div className="absolute top-4 right-4 z-10">
                    <div className="flex items-center gap-1 bg-gold text-white px-3 py-1 rounded-full text-sm font-medium">
                      <Star className="w-4 h-4 fill-current" />
                      Best Seller
                    </div>
                  </div>
                )}

                <div className="grid md:grid-cols-2 h-full">
                  {/* Image */}
                  <div className="relative p-6 flex items-center justify-center">
                    <motion.div
                      whileHover={{ scale: 1.05, rotate: 2 }}
                      transition={{ duration: 0.3 }}
                      className="relative"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full max-w-[250px] h-auto rounded-2xl shadow-xl"
                      />
                      {/* Glow Effect */}
                      <div className="absolute inset-0 bg-gold/20 rounded-2xl blur-xl -z-10 scale-110" />
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="p-6 md:p-8 flex flex-col">
                    <div className="mb-4">
                      <span className={`inline-block ${product.badgeColor} text-white text-xs font-medium px-3 py-1 rounded-full mb-3`}>
                        {product.ageRange}
                      </span>
                      <h3 className="font-serif text-2xl font-bold text-emerald-900 mb-1">
                        {product.name}
                      </h3>
                      <p className="text-emerald-600 text-sm">{product.subtitle}</p>
                    </div>

                    <p className="text-emerald-800/70 text-sm mb-4 flex-grow">
                      {product.description}
                    </p>

                    {/* Features */}
                    <ul className="space-y-2 mb-6">
                      {product.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-sm text-emerald-800/80">
                          <Check className="w-4 h-4 text-gold flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    {/* Price & CTA */}
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-emerald-100">
                      <div>
                        <span className="font-serif text-2xl font-bold text-emerald-900">
                          {product.price}
                        </span>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="btn-primary flex items-center gap-2 text-sm"
                      >
                        Add to Cart
                        <ArrowRight className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-ghost inline-flex items-center gap-2"
          >
            View All Products
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductShowcase;
