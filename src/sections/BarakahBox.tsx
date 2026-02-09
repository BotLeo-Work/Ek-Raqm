import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Star } from 'lucide-react';
import barakahBox from '../assets/barakah-box-new.png';

const BarakahBox = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="relative py-24 bg-[#0f3d2e] overflow-hidden">
      {/* Background Pattern/Texture overlay */}
      <div className="absolute inset-0 opacity-5 pattern-grid-lg text-white/5" />

      {/* Decorative Lanterns (CSS/SVG) */}
      <div className="absolute top-0 left-1/4 w-px h-32 bg-gold/50 mx-auto hidden md:block">
        <div className="absolute bottom-0 -left-6 w-12 h-16 border-2 border-gold rounded-b-xl flex items-center justify-center">
          <div className="w-8 h-10 border border-gold/50 rounded-b-lg" />
        </div>
      </div>
      <div className="absolute top-0 right-1/4 w-px h-24 bg-gold/50 mx-auto hidden md:block">
        <div className="absolute bottom-0 -left-5 w-10 h-14 border-2 border-gold rounded-b-xl flex items-center justify-center">
          <div className="w-6 h-8 border border-gold/50 rounded-b-lg" />
        </div>
      </div>

      {/* Floating Stars */}
      <Star className="absolute top-20 left-[15%] text-gold w-6 h-6 animate-pulse" fill="currentColor" />
      <Star className="absolute top-40 right-[20%] text-gold w-4 h-4 animate-pulse delay-700" fill="currentColor" />
      <Star className="absolute bottom-20 left-[10%] text-gold/60 w-8 h-8 opacity-50" />

      <div className="container mx-auto px-4 relative z-10 text-center">

        {/* EK RAQM Branding - Top Left relative to content or absolute */}
        <div className="absolute top-0 left-4 md:left-10 text-gold font-bold tracking-widest text-sm md:text-base">
          <div className="w-8 h-8 border-2 border-gold rounded-sm mb-1 rotate-45 mx-auto flex items-center justify-center">
            <span className="text-xs -rotate-45">R</span>
          </div>
          EK RAQM
        </div>

        {/* LIMITED EDITION - Top Right */}
        <div className="absolute top-0 right-4 md:right-10">
          <div className="border-2 border-gold rounded-full w-24 h-24 flex items-center justify-center rotate-12 bg-[#0f3d2e]/90 backdrop-blur-sm">
            <div className="border border-gold rounded-full w-20 h-20 flex flex-col items-center justify-center text-[10px] text-center text-gold font-bold tracking-widest leading-tight">
              <span>LIMITED</span>
              <Star className="w-3 h-3 my-1 fill-current" />
              <span>EDITION</span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto pt-16 pb-12"
        >
          {/* Main Title */}
          <h2 className="font-serif text-gold text-2xl md:text-3xl italic mb-2">The</h2>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-gold mb-6 tracking-tight">
            Barakah Box
          </h1>

          {/* Subtitle */}
          <p className="text-white/90 text-sm md:text-lg font-medium tracking-widest uppercase mb-4 px-4">
            A RAMADAN BOX FOR GROWING HEARTS AND GROWING MINDS
          </p>

          {/* Tagline Badge */}
          <div className="inline-block bg-gold py-2 px-6 md:px-10 rounded-full my-6 transform -rotate-1 shadow-glow hover:rotate-0 transition-transform duration-300">
            <span className="text-[#0f3d2e] font-bold text-xs md:text-sm tracking-wider">
              LITTLE HANDS, BIG HEARTS – LEARNING WITH BARAKAH
            </span>
          </div>

          <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-8">
            {/* Box Image with glow */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative group cursor-pointer"
            >
              <div className="absolute inset-0 bg-gold/20 blur-3xl rounded-full" />
              <img
                src={barakahBox}
                alt="Barakah Box"
                className="relative w-64 md:w-80 rounded-lg shadow-2xl border border-gold/20"
              />
            </motion.div>

            {/* Call to Action Side */}
            <div className="text-left space-y-4">
              <div className="text-gold font-serif text-3xl">£49.99</div>
              <button className="bg-gold hover:bg-gold-light text-[#0f3d2e] font-bold py-3 px-8 rounded-full transition-colors flex items-center gap-2 group">
                Pre-order Now
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
              <p className="text-white/60 text-xs max-w-[200px]">
                *Limited stock available for Ramadan 2026 delivery
              </p>
            </div>
          </div>
        </motion.div>

        {/* Bottom Crescent Decoration */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 opacity-20 pointer-events-none">
          <svg width="300" height="150" viewBox="0 0 300 150" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M150 150C232.843 150 300 82.8427 300 0C300 82.8427 232.843 150 150 150Z" fill="#D4AF37" />
            <path d="M0 0C0 82.8427 67.1573 150 150 150C67.1573 150 0 82.8427 0 0Z" fill="#D4AF37" />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default BarakahBox;
