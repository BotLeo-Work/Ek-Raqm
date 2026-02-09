import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Sparkles,
  Lightbulb,
  Award,
  Wallet,
  RefreshCw,
  TrendingUp,
  ArrowRight
} from 'lucide-react';
import motherChildMoney from '../assets/mother-child-money.jpg';

const HowItWorks = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  // Scaled down radius for a more compact compact orbit
  const orbitRadius = 310;

  const steps = [
    {
      title: 'Everyday money moments',
      description: 'Children learn through small, real-life actions.',
      icon: Sparkles,
      angle: 215, // Top Left
      textAlign: 'right',
      textOffsetX: -280, // Narrowed offset
    },
    {
      title: 'Clear intention from the start',
      description: 'Money is introduced as an amanah.',
      icon: Lightbulb,
      angle: 325, // Top Right
      textAlign: 'left',
      textOffsetX: 80,
    },
    {
      title: 'Good choices are recognised',
      description: 'Positive behaviour and effort are acknowledged.',
      icon: Award,
      angle: 180, // Mid Left
      textAlign: 'right',
      textOffsetX: -280,
    },
    {
      title: 'Parents guide, children practice',
      description: 'Parents stay involved, guiding conversations.',
      icon: Wallet,
      angle: 0, // Mid Right
      textAlign: 'left',
      textOffsetX: 80,
    },
    {
      title: 'Repetition builds strong habits',
      description: 'Simple actions repeated over time.',
      icon: RefreshCw,
      angle: 145, // Bottom Left
      textAlign: 'right',
      textOffsetX: -280,
    },
    {
      title: 'Generosity becomes natural',
      description: 'Giving is woven in from the beginning.',
      icon: TrendingUp,
      angle: 35, // Bottom Right
      textAlign: 'left',
      textOffsetX: 80,
    }
  ];

  return (
    <section ref={ref} id="how-it-works" className="relative py-20 lg:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header content centered explicitly */}
        <div className="text-center mb-12 relative z-10">
          <h2 className="font-serif text-3xl md:text-4xl font-black text-emerald-950 tracking-tight leading-none uppercase">
            HOW EK RAQM WORKS
          </h2>
          <p className="text-emerald-800/60 text-lg mt-3 font-medium">
            Simple lessons. Lasting impact.
          </p>
        </div>

        {/* Orbital Layout (Desktop) */}
        <div className="relative hidden lg:flex items-center justify-center h-[700px] w-full">

          {/* Dashed Orbit Line - Scaled Down (600px) */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-dashed border-emerald-50 rounded-full pointer-events-none"
            style={{ width: '580px', height: '580px' }}
          />

          {/* Center Image - SMALLER (360px) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative w-[360px] h-[360px] rounded-full border-[12px] border-emerald-900 overflow-hidden shadow-2xl z-20 flex-shrink-0"
          >
            <img src={motherChildMoney} alt="Mother and child learning" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-emerald-900/10 mix-blend-multiply" />
          </motion.div>

          {/* Orbiting Elements - Absolute Positioned from Center */}
          <div className="absolute inset-0 pointer-events-none">
            {steps.map((step, index) => {
              const x = Math.cos(step.angle * (Math.PI / 180)) * orbitRadius;
              const y = Math.sin(step.angle * (Math.PI / 180)) * orbitRadius;

              return (
                <div
                  key={index}
                  className="absolute top-1/2 left-1/2 flex items-center justify-center pointer-events-none"
                  style={{ transform: `translate(${x}px, ${y}px)` }}
                >
                  {/* Icon Circle - Smaller (w-20) */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ type: 'spring', stiffness: 100, delay: 0.1 * index }}
                    className="absolute w-20 h-20 rounded-full bg-emerald-900 border-[5px] border-[#C18230] flex items-center justify-center z-30 shadow-xl pointer-events-auto"
                  >
                    <step.icon className="w-8 h-8 text-white" />
                  </motion.div>

                  {/* Text Label - Offset relative to the icon position */}
                  <motion.div
                    initial={{ opacity: 0, x: step.textAlign === 'right' ? -15 : 15 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className={`absolute w-56 pointer-events-auto ${step.textAlign === 'right' ? 'text-right pr-6' : 'text-left pl-6'}`}
                    style={{ left: `${step.textOffsetX}px` }}
                  >
                    <h3 className="text-emerald-950 font-bold text-lg mb-1 leading-tight">{step.title}</h3>
                    <p className="text-emerald-800/60 text-sm leading-snug">{step.description}</p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile View (Simple Stack fallback) */}
        <div className="block lg:hidden space-y-12">
          <div className="relative w-64 h-64 mx-auto rounded-full border-8 border-emerald-900 overflow-hidden shadow-xl mb-10">
            <img src={motherChildMoney} alt="Mother and child" className="w-full h-full object-cover" />
          </div>
          <div className="space-y-8">
            {steps.map((step, index) => (
              <div key={index} className="flex gap-4 px-2 items-start">
                <div className="w-10 h-10 rounded-full bg-emerald-900 border-2 border-[#C18230] flex items-center justify-center flex-shrink-0 shadow-md">
                  <step.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-emerald-950 font-bold text-base mb-1">{step.title}</h3>
                  <p className="text-emerald-800/60 text-xs leading-snug">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Global CTA */}
        <div className="text-center mt-16">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-emerald-900 text-white rounded-full font-bold shadow-xl hover:bg-emerald-800 transition-all flex items-center gap-3 mx-auto text-base"
          >
            Explore our learning tools
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
