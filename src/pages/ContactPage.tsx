import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Plus, Minus } from 'lucide-react';
import SocialNewsletter from '../sections/SocialNewsletter';

const ContactPage = () => {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const toggleAccordion = (index: number) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    const faqs = [
        {
            question: "What age range is the Barakah Box suitable for?",
            answer: "The Barakah Box is designed for children aged 5-12, but younger children can enjoy it with parental guidance."
        },
        {
            question: "Do you ship internationally?",
            answer: "Yes, we ship to most countries worldwide. Shipping rates will be calculated at checkout."
        },
        {
            question: "Is the material based on specific Islamic teachings?",
            answer: "Yes, all content is reviewed by scholars to ensure alignment with authentic Islamic values and principles regarding wealth and charity."
        },
        {
            question: "What is your return policy?",
            answer: "We offer a 30-day satisfaction guarantee. If you're not happy with your purchase, you can return it for a full refund."
        }
    ];

    return (
        <div className="pt-24 min-h-screen">
            {/* Contact Hero */}
            <section className="relative py-20 bg-emerald-950 text-white overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-950" />
                    <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
                </div>

                <div className="relative z-10 section-padding text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-block px-4 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-gold text-sm font-medium mb-4">
                            Get in Touch
                        </span>
                        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                            We'd Love to Hear From You
                        </h1>
                        <p className="text-lg text-white/80 max-w-2xl mx-auto">
                            Have questions about our products or partnership opportunities?
                            Reach out to our team via the form below.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Main Content Grid */}
            <section className="section-padding py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                    {/* Contact Info & FAQ */}
                    <div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16">
                            {[
                                { icon: Mail, title: "Email Us", details: "salam@ekraqm.com" },
                                { icon: Phone, title: "Call Us", details: "+1 (555) 123-4567" },
                                { icon: MapPin, title: "Visit Us", details: "123 Innovation Dr, Tech City" }
                            ].map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="bg-white p-6 rounded-2xl shadow-lg border border-emerald-900/5 hover:border-gold/30 transition-colors duration-300"
                                >
                                    <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center mb-4 text-emerald-900">
                                        <item.icon size={24} />
                                    </div>
                                    <h3 className="font-serif text-lg font-bold text-emerald-900 mb-2">{item.title}</h3>
                                    <p className="text-emerald-900/60">{item.details}</p>
                                </motion.div>
                            ))}
                        </div>

                        {/* FAQ Section */}
                        <div className="bg-cream-dark/30 rounded-3xl p-8 border border-emerald-900/5">
                            <h2 className="font-serif text-2xl font-bold text-emerald-900 mb-6">Frequently Asked Questions</h2>
                            <div className="space-y-4">
                                {faqs.map((faq, index) => (
                                    <div key={index} className="border-b border-emerald-900/10 pb-4 last:border-0 last:pb-0">
                                        <button
                                            onClick={() => toggleAccordion(index)}
                                            className="w-full flex items-center justify-between text-left py-2 hover:text-gold transition-colors"
                                        >
                                            <span className="font-medium text-emerald-900">{faq.question}</span>
                                            {activeIndex === index ? <Minus size={18} /> : <Plus size={18} />}
                                        </button>
                                        <AnimatePresence>
                                            {activeIndex === index && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: 'auto', opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    className="overflow-hidden"
                                                >
                                                    <p className="text-emerald-900/60 pb-2 text-sm leading-relaxed">
                                                        {faq.answer}
                                                    </p>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-emerald-900/5 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full blur-2xl translate-x-1/2 -translate-y-1/2" />

                        <h2 className="font-serif text-3xl font-bold text-emerald-900 mb-2">Send us a Message</h2>
                        <p className="text-emerald-900/60 mb-8">Fill out the form below and we'll get back to you within 24 hours.</p>

                        <form className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-emerald-900">First Name</label>
                                    <input type="text" className="w-full px-4 py-3 rounded-lg bg-cream border border-emerald-900/10 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all" placeholder="John" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-emerald-900">Last Name</label>
                                    <input type="text" className="w-full px-4 py-3 rounded-lg bg-cream border border-emerald-900/10 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all" placeholder="Doe" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-emerald-900">Email Address</label>
                                <input type="email" className="w-full px-4 py-3 rounded-lg bg-cream border border-emerald-900/10 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all" placeholder="john@example.com" />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-emerald-900">Subject</label>
                                <select className="w-full px-4 py-3 rounded-lg bg-cream border border-emerald-900/10 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all text-emerald-900/80">
                                    <option>General Inquiry</option>
                                    <option>Order Support</option>
                                    <option>Partnership</option>
                                    <option>Other</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-emerald-900">Message</label>
                                <textarea rows={4} className="w-full px-4 py-3 rounded-lg bg-cream border border-emerald-900/10 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all resize-none" placeholder="How can we help you?" />
                            </div>

                            <button className="w-full btn-primary flex items-center justify-center gap-2 group">
                                Send Message
                                <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </form>
                    </div>
                </div>
            </section>

            {/* Social Newsletter */}
            <SocialNewsletter />
        </div>
    );
};

export default ContactPage;
