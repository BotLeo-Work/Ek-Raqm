import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import BoxImage from '../assets/barakah-box-new.png';
import FamilyImage from '../assets/family-learning.jpg';

const ValuesBubbles = () => {
    return (
        <section className="relative py-20 lg:py-32 bg-[#0B4D3B] text-white overflow-hidden section-padding">
            {/* Background Gradient Spot - Subtle matching the dark theme */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />

            {/* 1. Header & Text Content */}
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start mb-12 relative z-10">
                {/* Left Header */}
                <div>
                    <h2 className="font-serif text-4xl sm:text-5xl lg:text-7xl font-bold mb-8 leading-tight">
                        WHAT IS <span className="text-[#E5A853]">EK RAQM?</span>
                    </h2>
                    <a
                        href="/shop"
                        className="inline-flex items-center gap-2 bg-[#E5A853] hover:bg-[#D4943D] text-emerald-950 font-bold px-8 py-3.5 rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(229,168,83,0.3)] hover:shadow-[0_0_30px_rgba(229,168,83,0.5)]"
                    >
                        Shop the Barakah Box
                        <ArrowUpRight className="w-5 h-5" />
                    </a>
                </div>

                {/* Right Paragraph */}
                <div className="lg:pl-8 lg:pt-2">
                    <h3 className="font-bold text-xl mb-4 text-white">Teaching money the way schools don't</h3>
                    <div className="text-white/80 leading-relaxed text-lg space-y-6 max-w-xl">
                        <p>
                            Children grow up surrounded by money - spending it, asking for it, seeing it used every day.
                            Yet they're rarely taught how to understand it, respect it, or use it responsibly.
                        </p>
                        <p>
                            And what is taught often misses what matters most to Muslim families:
                            intention, balance, generosity, and barakah.
                        </p>
                        <p className="font-medium text-white/95">
                            Ek Raqm exists to change that.
                        </p>
                    </div>
                </div>
            </div>

            {/* 2. Visual Bubble Composition */}
            <div className="relative w-full max-w-[1200px] mx-auto mt-12 hidden sm:block" style={{ height: '640px' }}>

                {/* Box Image - Centered relative to right column text */}
                <motion.div
                    className="absolute z-10"
                    style={{ top: '-10%', left: '62%', width: '360px', transform: 'translateX(-50%) rotate(5deg)' }}
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                >
                    <img src={BoxImage} alt="The Barakah Box" className="w-full drop-shadow-2xl" />
                </motion.div>

                {/* 1. Education Support (Left Big) */}
                <motion.div
                    className="absolute z-20 rounded-full flex items-center justify-center shadow-2xl"
                    style={{ backgroundColor: '#C18230', top: '15%', left: '5%', width: '360px', height: '360px' }}
                    whileHover={{ scale: 1.05 }}
                >
                    <span className="text-white font-serif text-4xl font-bold text-center px-8 leading-tight">Education Support</span>
                </motion.div>

                {/* 2. Smart Spending (Bottom Left) */}
                <motion.div
                    className="absolute z-30 rounded-full flex items-center justify-center shadow-2xl"
                    style={{ backgroundColor: '#FDCD68', top: '55%', left: '22%', width: '280px', height: '280px' }}
                    whileHover={{ scale: 1.05 }}
                >
                    <span className="text-[#0B4D3B] font-serif text-3xl font-bold text-center px-6 leading-tight">Smart Spending</span>
                </motion.div>

                {/* 3. Family Image (Center) */}
                <div
                    className="absolute z-10 rounded-full overflow-hidden border-4 border-[#FDCD68]/30 shadow-2xl"
                    style={{ top: '48%', left: '48%', width: '260px', height: '260px', transform: 'translate(-50%, -50%)' }}
                >
                    <img src={FamilyImage} alt="Family Learning" className="w-full h-full object-cover opacity-95" />
                    <div className="absolute inset-0 bg-[#0B4D3B]/10 mix-blend-multiply"></div>
                </div>

                {/* 4. Family Impact (Bottom Center Right) */}
                <motion.div
                    className="absolute z-20 rounded-full flex items-center justify-center shadow-2xl"
                    style={{ backgroundColor: '#C18230', top: '62%', left: '55%', width: '240px', height: '240px' }}
                    whileHover={{ scale: 1.05 }}
                >
                    <span className="text-white font-serif text-3xl font-bold text-center px-4 leading-tight">Family Impact</span>
                </motion.div>

                {/* 5. Barakah (Right Small) */}
                <motion.div
                    className="absolute z-10 rounded-full flex items-center justify-center shadow-xl"
                    style={{ backgroundColor: '#FDCD68', top: '42%', right: '21%', width: '150px', height: '150px' }}
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                >
                    <span className="text-[#0B4D3B] font-serif text-xl font-bold text-center">Barakah</span>
                </motion.div>

                {/* 6. Habit Building (Far Right Big) */}
                <motion.div
                    className="absolute z-30 rounded-full flex items-center justify-center shadow-2xl"
                    style={{ backgroundColor: '#C18230', top: '48%', right: '2%', width: '280px', height: '280px' }}
                    whileHover={{ scale: 1.05 }}
                >
                    <span className="text-white font-serif text-3xl font-bold text-center px-6 leading-tight">Habit Building</span>
                </motion.div>
            </div>
        </section>
    );
};
export default ValuesBubbles;
