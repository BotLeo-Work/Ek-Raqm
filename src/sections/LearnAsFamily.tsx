import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Users, BookOpen, Heart } from 'lucide-react';
import familyLearning from '../assets/family-learning.jpg';

const LearnAsFamily = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const benefits = [
    {
      icon: Users,
      title: 'Family Bonding',
      description: 'Strengthen relationships through shared learning experiences',
    },
    {
      icon: BookOpen,
      title: 'Lifelong Lessons',
      description: 'Create memories and habits that last a lifetime',
    },
    {
      icon: Heart,
      title: 'Values in Action',
      description: 'Practice Islamic principles together as a family',
    },
  ];

  return (
    <section ref={ref} className="relative py-20 lg:py-28 bg-emerald-50 overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 right-20 w-64 h-64 bg-gold/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-48 h-48 bg-emerald-200/50 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 section-padding">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="text-gold font-medium text-sm uppercase tracking-wider mb-4 block">
              Family Learning
            </span>
            
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-emerald-900 mb-6 leading-tight">
              Learn as a <span className="text-gold">Family</span>
            </h2>
            
            <p className="text-emerald-800/70 text-lg leading-relaxed mb-8">
              Money education isn't just for children – it's a journey the whole family 
              takes together. Our programs are designed to spark meaningful conversations 
              between parents and children, creating opportunities for bonding while 
              building essential life skills.
            </p>

            {/* Benefits */}
            <div className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <benefit.icon className="w-6 h-6 text-emerald-700" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-emerald-900 mb-1">{benefit.title}</h3>
                    <p className="text-emerald-700/70 text-sm">{benefit.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary flex items-center gap-2"
            >
              Start Your Family Journey
              <ArrowRight className="w-4 h-4" />
            </motion.button>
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
                src={familyLearning}
                alt="Family learning together"
                className="w-full h-auto object-cover"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/40 via-transparent to-transparent" />
            </div>

            {/* Floating Stats */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-5"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gold/20 rounded-full flex items-center justify-center">
                  <Users className="w-7 h-7 text-gold" />
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold text-emerald-900">4.9/5</p>
                  <p className="text-emerald-600 text-sm">Family Satisfaction</p>
                </div>
              </div>
            </motion.div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gold/20 rounded-full blur-xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LearnAsFamily;
