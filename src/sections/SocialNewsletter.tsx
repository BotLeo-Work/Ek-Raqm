import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Facebook, Instagram, Twitter, Youtube, Linkedin, ArrowRight, Mail } from 'lucide-react';

const SocialNewsletter = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const socialLinks = [
    { icon: Facebook, name: 'Facebook', href: '#', color: 'bg-[#1877F2]' },
    { icon: Instagram, name: 'Instagram', href: '#', color: 'bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737]' },
    { icon: Twitter, name: 'X', href: '#', color: 'bg-black' },
    { icon: Youtube, name: 'YouTube', href: '#', color: 'bg-[#FF0000]' },
    { icon: Linkedin, name: 'LinkedIn', href: '#', color: 'bg-[#0A66C2]' },
  ];

  return (
    <section ref={ref} id="contact" className="relative py-20 lg:py-28 bg-emerald-900 overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 section-padding">
        <div className="max-w-4xl mx-auto text-center">
          {/* Social Media Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="mb-16"
          >
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-4">
              Follow Us on Social Media
            </h2>
            <p className="text-white/70 mb-8">
              Join our community for daily tips, inspiration, and updates
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.1 * index }}
                  whileHover={{ scale: 1.1, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className={`${social.color} w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-shadow hover:shadow-xl`}
                >
                  <social.icon className="w-6 h-6 text-white" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Divider */}
          <div className="w-24 h-px bg-gold/30 mx-auto mb-16" />

          {/* Newsletter Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center">
                <Mail className="w-6 h-6 text-gold" />
              </div>
            </div>
            
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4">
              Be Part of the Ek Raqm Journey
            </h2>
            <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
              Subscribe to our newsletter for exclusive content, parenting tips, 
              and early access to new products.
            </p>

            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-grow px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-gold transition-colors"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary flex items-center justify-center gap-2 px-8"
              >
                Subscribe
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </form>

            <p className="text-white/50 text-sm mt-4">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </motion.div>

          {/* Quote */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-16"
          >
            <blockquote className="font-serif text-xl sm:text-2xl text-gold italic">
              "Giving is not separate from learning – it's part of it."
            </blockquote>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SocialNewsletter;
