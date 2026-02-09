import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Sparkles, BookOpen, Heart } from 'lucide-react';
import faithLearning from '../assets/faith-learning.jpg';

const FaithLedLearning = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="relative py-20 lg:py-28 overflow-hidden">
      {/* Yellow Background */}
      <div className="absolute inset-0 bg-[#F5CC72]" />

      {/* Decorative Patterns */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />

      {/* Islamic Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0L37.5 7.5L45 0L52.5 7.5L60 0V15L52.5 22.5L60 30L52.5 37.5L60 45V60L52.5 52.5L45 60L37.5 52.5L30 60L22.5 52.5L15 60L7.5 52.5L0 60V45L7.5 37.5L0 30L7.5 22.5L0 15V0L7.5 7.5L15 0L22.5 7.5L30 0Z' fill='%23D4AF37' fill-opacity='1'/%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px'
        }}
      />

      <div className="relative z-10 section-padding">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-emerald-900" />
              <span className="text-emerald-900 font-medium text-sm uppercase tracking-wider">Our Approach</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-emerald-950 mb-6 leading-tight">
              Faith-Led Learning
            </h2>

            <p className="text-emerald-950/80 text-lg leading-relaxed mb-8">
              At Ek Raqm, we believe that teaching children about money is more than just
              numbers – it's about instilling values that last a lifetime. Our approach
              combines Islamic principles with practical financial education, helping children
              understand the spiritual and practical aspects of wealth.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-emerald-900/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <BookOpen className="w-6 h-6 text-emerald-900" />
                </div>
                <div>
                  <h3 className="text-emerald-950 font-semibold mb-1">Quranic Values</h3>
                  <p className="text-emerald-950/70 text-sm">Rooted in Islamic teachings about wealth and responsibility</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-emerald-900/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Heart className="w-6 h-6 text-emerald-900" />
                </div>
                <div>
                  <h3 className="text-emerald-950 font-semibold mb-1">Heart-Centered</h3>
                  <p className="text-emerald-950/70 text-sm">Focusing on intention and gratitude in every transaction</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={faithLearning}
                alt="Mother teaching child about money"
                className="w-full h-auto object-cover"
              />
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/30 to-transparent" />
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="absolute -bottom-6 -left-6 bg-gold text-emerald-900 px-6 py-4 rounded-2xl shadow-xl"
            >
              <p className="font-serif font-bold text-2xl">100%</p>
              <p className="text-sm font-medium">Islamic Values</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FaithLedLearning;
