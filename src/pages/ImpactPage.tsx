import { motion } from 'framer-motion';
import { Users, BookOpen, Globe, Heart } from 'lucide-react';
import OurImpact from '../sections/OurImpact';
import StatsSection from '../sections/StatsSection';
import LookingAhead from '../sections/LookingAhead';

const impactStats = [
    {
        icon: Users,
        number: '50,000+',
        label: 'Families Reached',
        description: 'Teaching financial literacy across the globe',
    },
    {
        icon: BookOpen,
        number: '100,000+',
        label: 'Resources Distributed',
        description: 'Workbooks, kits, and digital materials',
    },
    {
        icon: Globe,
        number: '45+',
        label: 'Countries',
        description: 'Expanding our reach worldwide',
    },
    {
        icon: Heart,
        number: '$500K+',
        label: 'Charitable Giving',
        description: 'Inspired through our programs',
    },
];

const milestones = [
    {
        year: '2020',
        title: 'The Beginning',
        description: 'Ek Raqm was founded with a vision to teach Islamic financial literacy to children.',
    },
    {
        year: '2021',
        title: 'First 10,000 Families',
        description: 'Our resources reached 10,000 families across 15 countries.',
    },
    {
        year: '2022',
        title: 'Barakah Box Launch',
        description: 'Introduced our flagship product that combines learning with hands-on activities.',
    },
    {
        year: '2023',
        title: 'Global Expansion',
        description: 'Partnered with Islamic schools and organizations in 45+ countries.',
    },
    {
        year: '2024',
        title: 'Digital Platform',
        description: 'Launched our online learning platform for interactive education.',
    },
];

const ImpactPage = () => {
    return (
        <main id="impact" className="pt-24">
            {/* Impact Hero */}
            <section className="section-padding py-20 lg:py-32 bg-gradient-to-b from-emerald-900 to-emerald-800 text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-20 left-20 w-64 h-64 bg-gold rounded-full blur-3xl" />
                    <div className="absolute bottom-20 right-20 w-96 h-96 bg-gold rounded-full blur-3xl" />
                </div>

                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-block px-4 py-2 bg-gold/20 text-gold rounded-full text-sm font-medium mb-6">
                            Our Impact
                        </span>
                        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                            Making a <span className="text-gold">Difference</span> Together
                        </h1>
                        <p className="text-lg md:text-xl text-white/80 leading-relaxed max-w-3xl mx-auto">
                            Every resource we create, every family we reach, brings us closer to our goal
                            of raising a generation that understands the true value of money through Islamic principles.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Impact Stats */}
            <section className="section-padding py-20 bg-white -mt-12 relative z-20">
                <div className="max-w-6xl mx-auto">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {impactStats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="bg-cream rounded-2xl p-6 text-center border border-gray-100 hover:shadow-lg transition-shadow duration-300"
                            >
                                <div className="w-14 h-14 mx-auto mb-4 bg-gradient-to-br from-gold to-[#D4943D] rounded-xl flex items-center justify-center">
                                    <stat.icon className="w-7 h-7 text-white" />
                                </div>
                                <h3 className="text-3xl font-bold text-emerald-900 mb-1">{stat.number}</h3>
                                <p className="font-medium text-gold mb-2">{stat.label}</p>
                                <p className="text-sm text-gray-500">{stat.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Journey Timeline */}
            <section className="section-padding py-20 bg-cream">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="font-serif text-3xl md:text-4xl font-bold text-emerald-900 mb-4">
                            Our Journey
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            From humble beginnings to a global movement, here's how we've grown together.
                        </p>
                    </motion.div>

                    <div className="relative">
                        {/* Timeline Line */}
                        <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-gold via-emerald-900 to-gold transform -translate-x-1/2 hidden md:block" />

                        {milestones.map((milestone, index) => (
                            <motion.div
                                key={milestone.year}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className={`relative flex items-center mb-12 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                                    }`}
                            >
                                <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                                    <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100">
                                        <span className="inline-block px-3 py-1 bg-gold/10 text-gold rounded-full text-sm font-bold mb-3">
                                            {milestone.year}
                                        </span>
                                        <h3 className="font-serif text-xl font-bold text-emerald-900 mb-2">
                                            {milestone.title}
                                        </h3>
                                        <p className="text-gray-600">{milestone.description}</p>
                                    </div>
                                </div>

                                {/* Timeline Dot */}
                                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gold rounded-full border-4 border-cream" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <OurImpact />
            <StatsSection />
            <LookingAhead />
        </main>
    );
};

export default ImpactPage;
