import { motion } from 'framer-motion';
import { Users, Globe, BookOpen, Star } from 'lucide-react';

const stats = [
    { icon: Users, value: "1,500+", label: "Happy Families" },
    { icon: Globe, value: "15+", label: "Countries Reached" },
    { icon: BookOpen, value: "50+", label: "Educational Activities" },
    { icon: Star, value: "5/5", label: "Average Rating" }
];

const StatsSection = () => {
    return (
        <section className="py-20 bg-emerald-950 text-white relative overflow-hidden">
            <div className="section-padding relative z-10">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-6xl mx-auto">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="text-center"
                        >
                            <div className="w-16 h-16 mx-auto mb-4 bg-white/10 rounded-full flex items-center justify-center text-gold">
                                <stat.icon size={28} />
                            </div>
                            <h3 className="text-4xl font-serif font-bold text-white mb-2">{stat.value}</h3>
                            <p className="text-white/60 uppercase tracking-widest text-sm font-medium">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
export default StatsSection;
