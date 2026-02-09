import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Wallet, Check } from 'lucide-react';
import motherChildMoney from '../assets/mother-child-money.jpg';

const MoneyIslamicWay = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const points = [
    "That money is a responsibility, not just a reward",
    "When to save, when to spend, and when to give",
    "That generosity increases barakah",
    "That good choices matter more than big amounts"
  ];

  return (
    <section ref={ref} id="about" className="relative py-20 lg:py-28 bg-cream overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-100/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="relative z-10 section-padding">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image with Blob Mask - Kept EXACTLY same for visual consistency */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative">
              {/* Main Image with Organic Shape */}
              <div className="relative overflow-hidden blob-mask">
                <img
                  src={motherChildMoney}
                  alt="Mother teaching child about Islamic money principles"
                  className="w-full h-auto object-cover aspect-[4/3]"
                />
                {/* Subtle Overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-emerald-900/20 to-transparent" />
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gold/20 rounded-full blur-xl" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-emerald-200/50 rounded-full blur-xl" />

              {/* Floating Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="absolute -bottom-8 right-8 bg-white rounded-2xl shadow-xl p-5 max-w-[200px]"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                    <Wallet className="w-5 h-5 text-emerald-700" />
                  </div>
                  <div>
                    <p className="font-bold text-emerald-900">Amanah</p>
                    <p className="text-xs text-emerald-600">Trust & Responsibility</p>
                  </div>
                </div>
                <p className="text-sm text-emerald-800/70">
                  Money is a trust from Allah to be managed wisely
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <span className="text-gold font-medium text-sm uppercase tracking-wider mb-4 block">
              Finance with values at the centre
            </span>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-emerald-900 mb-6 leading-tight">
              MONEY, THE ISLAMIC WAY
            </h1>

            <p className="text-emerald-800/80 text-lg leading-relaxed mb-8">
              In Islam, money is more than currency - it’s an amanah. Ek Raqm helps families teach children:
            </p>

            {/* Principles List */}
            <div className="space-y-4 mb-8">
              {points.map((point, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Check className="w-5 h-5 text-emerald-700" />
                  </div>
                  <div>
                    <p className="font-medium text-emerald-900">{point}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <p className="text-emerald-900 font-medium text-lg mb-8 italic">
              These lessons aren’t taught in schools - but they shape a child for life.
            </p>

            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-3 bg-emerald-900 text-white rounded-full font-medium hover:bg-emerald-800 transition-colors flex items-center gap-2"
            >
              Learn more about our approach
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MoneyIslamicWay;
