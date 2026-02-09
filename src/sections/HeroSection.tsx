import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import Logo from '../assets/Logo.svg';
import Slide1 from '../assets/Slide1.png';
import Slide2 from '../assets/Slide2.png';
import Slide3 from '../assets/Slide3.png';
import Slide4 from '../assets/Slide4.png';

// Slide data for the carousel
const slides = [
  {
    id: 1,
    image: Slide1,
    badge: 'GET 29% OFF TODAY ONLY!',
    heading: 'The Barakah Box is here.',
    headingLine2: '',
    headingLine3: '',
    subtext: 'A faith-led learning box that helps children build healthy money habits - saving, spending, and giving - the Islamic way.',
    buttonText: 'Shop the Barakah Box',
    buttonLink: '/shop',
  },
  {
    id: 2,
    image: Slide2,
    badge: 'GET 29% OFF TODAY ONLY!',
    heading: 'Small habits. Shared moments.',
    headingLine2: '',
    headingLine3: '',
    subtext: 'Daily activities that help families practise good money choices, kindness, and responsibility - together, one day at a time.',
    buttonText: 'Explore Ek Raqm',
    buttonLink: '/shop',
  },
  {
    id: 3,
    image: Slide3,
    badge: 'GET 29% OFF TODAY ONLY!',
    heading: 'Learning that gives back.',
    headingLine2: '',
    headingLine3: '',
    subtext: 'With every Ek Raqm learning box sold, a donation is made to support children’s education — because giving is part of our wealth.',
    buttonText: 'Our Impact',
    buttonLink: '/impact',
  },
  {
    id: 4,
    image: Slide4,
    badge: 'GET 29% OFF TODAY ONLY!',
    heading: 'Growing with your child.',
    headingLine2: '',
    headingLine3: '',
    subtext: 'The Ek Raqm app is coming in 2026 - built to support the habits families begin offline today.',
    buttonText: 'Join the Waitlist',
    buttonLink: '/contact',
  },
];

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(1);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  const goToSlide = (index: number) => {
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
  };

  // Auto-advance slides every 6 seconds
  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const slideVariants = {
    enter: {
      opacity: 0,
      y: 20,
      transition: { duration: 0.5, ease: "easeOut" as const }
    },
    center: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const }
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: { duration: 0.2, ease: "easeIn" as const }
    },
  };

  const backgroundVariants = {
    enter: {
      opacity: 0,
    },
    center: {
      opacity: 1,
    },
    exit: {
      opacity: 0,
      zIndex: 0,
    },
  };

  const currentData = slides[currentSlide];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Gradient */}
      {/* Background Images */}
      <div className="absolute inset-0 z-0 bg-[#0B4D3B]">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentSlide}
            variants={backgroundVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <img
              src={slides[currentSlide].image}
              alt=""
              className="w-full h-full object-cover"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-emerald-950/70 mix-blend-multiply" />
            <div className="absolute inset-0 bg-black/30" />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-transparent to-emerald-950/30" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="flex flex-col items-center"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8"
            >
              <img src={Logo} alt="" className="w-4 h-4" />
              <span className="text-white/90 text-xs sm:text-sm font-medium tracking-wide">
                {currentData.badge}
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
            >
              <span className="block">{currentData.heading}</span>
              {currentData.headingLine2 && <span className="block">{currentData.headingLine2}</span>}
              {currentData.headingLine3 && <span className="block">{currentData.headingLine3}</span>}
            </motion.h1>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-base sm:text-lg text-white/80 mb-10 max-w-xl"
            >
              {currentData.subtext}
            </motion.p>

            {/* CTA Button */}
            <motion.a
              href={currentData.buttonLink}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#FFD586] to-[#E5A853] text-black font-semibold px-8 py-3.5 rounded-full transition-all duration-300 shadow-[0_0_25px_rgba(229,168,83,0.45)] hover:shadow-[0_0_35px_rgba(229,168,83,0.6)]"
            >
              {currentData.buttonText}
              <ArrowUpRight className="w-5 h-5" />
            </motion.a>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white transition-all duration-300"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white transition-all duration-300"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-300 rounded-full ${index === currentSlide
              ? 'w-8 h-2 bg-[#E5A853]'
              : 'w-2 h-2 bg-white/40 hover:bg-white/60'
              }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>


      {/* Bottom Curve Divider */}
      <div className="absolute bottom-0 left-0 right-0 z-20 translate-y-[1px]">
        <svg
          viewBox="0 0 1440 100"
          className="w-full h-12 sm:h-16 md:h-20 lg:h-24 fill-[#F5CC72]"
          preserveAspectRatio="none"
        >
          <path d="M0,0 C480,100 960,100 1440,0 L1440,100 L0,100 Z" />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;

