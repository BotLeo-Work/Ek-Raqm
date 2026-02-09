import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { TrendingUp, Heart, Globe, Users, ArrowRight } from 'lucide-react';

const OurImpact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const impactStats = [
    {
      icon: TrendingUp,
      value: '85%',
      label: 'Improved Saving Habits',
      description: 'Children who use Ek Raqm show significant improvement in saving behavior',
    },
    {
      icon: Heart,
      value: '90%',
      label: 'Increased Charity Awareness',
      description: 'Families report children better understand the importance of giving',
    },
    {
      icon: Globe,
      value: '50+',
      label: 'Countries Reached',
      description: 'Our programs have touched families across the Muslim world',
    },
    {
      icon: Users,
      value: '10K+',
      label: 'Lives Impacted',
      description: 'Children and parents learning together through our programs',
    },
  ];

  const testimonials = [
    {
      quote: "Ek Raqm has transformed how we talk about money with our children. It's no longer just about saving – it's about understanding barakah.",
      author: "Amina R.",
      location: "London, UK",
    },
    {
      quote: "The Barakah Box made Ramadan so meaningful for our family. My kids actually looked forward to their daily money lessons!",
      author: "Omar K.",
      location: "Toronto, Canada",
    },
  ];

  return (
    <section ref={ref} id="impact" className="relative py-20 lg:py-28 bg-cream overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-100/50 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl translate-y-1/2" />

      <div className="relative z-10 section-padding">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-gold font-medium text-sm uppercase tracking-wider mb-4 block">
            Making a Difference
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-emerald-900 mb-4">
            Our Impact
          </h2>
          <p className="text-emerald-800/70 text-lg max-w-2xl mx-auto">
            Every family that joins Ek Raqm becomes part of a movement to raise 
            financially responsible, values-driven Muslim children.
          </p>
        </motion.div>

        {/* Impact Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {impactStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="bg-white rounded-2xl p-6 shadow-soft hover:shadow-lg transition-shadow duration-300"
            >
              <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
                <stat.icon className="w-7 h-7 text-emerald-700" />
              </div>
              <p className="font-serif text-3xl font-bold text-emerald-900 mb-1">
                {stat.value}
              </p>
              <p className="font-semibold text-emerald-800 mb-2">{stat.label}</p>
              <p className="text-emerald-700/60 text-sm">{stat.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="grid md:grid-cols-2 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-emerald-900 rounded-2xl p-8 relative"
            >
              {/* Quote Mark */}
              <div className="absolute -top-4 left-8 w-8 h-8 bg-gold rounded-full flex items-center justify-center">
                <span className="text-emerald-900 font-serif text-2xl font-bold">"</span>
              </div>
              
              <p className="text-white/90 text-lg leading-relaxed mb-6 italic">
                {testimonial.quote}
              </p>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center">
                  <span className="text-gold font-semibold">
                    {testimonial.author.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-white font-semibold">{testimonial.author}</p>
                  <p className="text-white/60 text-sm">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-ghost inline-flex items-center gap-2"
          >
            Read More Success Stories
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default OurImpact;
