import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Rocket, Calendar, Bell } from 'lucide-react';
import lookingAhead from '../assets/looking-ahead.jpg';

const LookingAhead = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const upcomingFeatures = [
    {
      icon: Rocket,
      title: 'Mobile App Launch',
      description: 'Track savings, set goals, and earn rewards on the go',
      timeline: 'Coming Q2 2026',
    },
    {
      icon: Calendar,
      title: 'Year-Round Programs',
      description: 'Beyond Ramadan – continuous learning throughout the year',
      timeline: 'Coming Soon',
    },
    {
      icon: Bell,
      title: 'Parent Dashboard',
      description: 'Monitor progress and get personalized insights',
      timeline: 'In Development',
    },
  ];

  return (
    <section ref={ref} className="relative py-20 lg:py-28 bg-emerald-50 overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-200/50 rounded-full blur-3xl translate-y-1/2" />

      <div className="relative z-10 section-padding">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={lookingAhead}
                alt="Looking ahead to the future"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/30 to-transparent" />
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gold/20 rounded-full blur-xl" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-emerald-200/50 rounded-full blur-xl" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <span className="text-gold font-medium text-sm uppercase tracking-wider mb-4 block">
              The Future
            </span>
            
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-emerald-900 mb-6 leading-tight">
              Looking <span className="text-gold">Ahead</span>
            </h2>
            
            <p className="text-emerald-800/70 text-lg leading-relaxed mb-8">
              We're just getting started. Our vision is to create a comprehensive 
              ecosystem for Islamic financial education that grows with your family. 
              From apps to advanced programs, here's what's coming next.
            </p>

            {/* Upcoming Features */}
            <div className="space-y-4 mb-8">
              {upcomingFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: 30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-emerald-700" />
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-emerald-900">{feature.title}</h3>
                      <span className="text-xs text-gold font-medium bg-gold/10 px-2 py-1 rounded-full">
                        {feature.timeline}
                      </span>
                    </div>
                    <p className="text-emerald-700/70 text-sm">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Newsletter CTA */}
            <div className="bg-emerald-900 rounded-2xl p-6">
              <h3 className="font-serif text-xl font-bold text-white mb-2">
                Stay in the Loop
              </h3>
              <p className="text-white/70 text-sm mb-4">
                Be the first to know about new features and product launches.
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-grow px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-gold"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary px-6"
                >
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LookingAhead;
