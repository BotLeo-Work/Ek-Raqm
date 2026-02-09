import { motion } from 'framer-motion';
import FaithLedLearning from '../sections/FaithLedLearning';
import ValuesBubbles from '../sections/ValuesBubbles';
import MoneyIslamicWay from '../sections/MoneyIslamicWay';
import LookingAhead from '../sections/LookingAhead';

const AboutPage = () => {
    return (
        <main id="about" className="pt-24">
            {/* About Hero Section */}
            <section className="section-padding py-20 lg:py-32 bg-gradient-to-b from-cream to-white">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-block px-4 py-2 bg-gold/10 text-gold rounded-full text-sm font-medium mb-6"
                    >
                        About Ek Raqm
                    </motion.span>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-emerald-900 mb-6"
                    >
                        Teaching Children the <span className="text-gradient-gold">Value of Money</span> Through Faith
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto"
                    >
                        Ek Raqm is on a mission to empower the next generation with financial literacy
                        rooted in Islamic values. We believe that teaching children about money management
                        through the lens of faith creates responsible, generous, and mindful individuals.
                    </motion.p>
                </div>
            </section>

            {/* Our Story Section */}
            <section className="section-padding py-20 bg-white">
                <div className="max-w-6xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="font-serif text-3xl md:text-4xl font-bold text-emerald-900 mb-6">
                                Our Story
                            </h2>
                            <p className="text-gray-600 leading-relaxed mb-4">
                                Founded with a passion for both Islamic education and financial literacy,
                                Ek Raqm was born from the realization that children need guidance on managing
                                money in a way that aligns with their faith.
                            </p>
                            <p className="text-gray-600 leading-relaxed mb-4">
                                Our team of educators, parents, and financial experts came together to create
                                engaging, age-appropriate resources that make learning about money fun while
                                instilling important values like generosity, responsibility, and gratitude.
                            </p>
                            <p className="text-gray-600 leading-relaxed">
                                Today, we're proud to serve thousands of families worldwide, helping children
                                develop a healthy relationship with money that will last a lifetime.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="relative"
                        >
                            <div className="aspect-square rounded-3xl bg-gradient-to-br from-emerald-900 to-emerald-700 p-8 flex items-center justify-center">
                                <div className="text-center text-white">
                                    <span className="text-6xl md:text-8xl font-serif font-bold text-gold">1</span>
                                    <p className="text-xl md:text-2xl font-medium mt-4">Raqm at a Time</p>
                                    <p className="text-white/70 mt-2">Building financial wisdom</p>
                                </div>
                            </div>
                            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gold/20 rounded-full blur-2xl" />
                        </motion.div>
                    </div>
                </div>
            </section>

            <FaithLedLearning />
            <ValuesBubbles />
            <MoneyIslamicWay />
            <LookingAhead />
        </main>
    );
};

export default AboutPage;
