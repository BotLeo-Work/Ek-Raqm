import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Search, ShoppingBag } from 'lucide-react';
import Logo from '../assets/Logo.svg';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const leftNavLinks = [
    { name: 'HOME', path: '/', id: 'home' },
    { name: 'SHOP', path: '/shop', id: 'shop' },
    { name: 'ABOUT', path: '/about', id: 'about' },
  ];

  const rightNavLinks = [
    { name: 'OUR IMPACT', path: '/impact', id: 'impact' },
    { name: 'CONTACT US', path: '/contact', id: 'contact' },
  ];

  const allNavLinks = [...leftNavLinks, ...rightNavLinks];

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const handleMobileNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Floating Navbar Container */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 lg:px-12 xl:px-24"
      >
        {/* Floating Pill Navbar */}
        <nav className="relative bg-gradient-to-b from-white to-gray-50/95 backdrop-blur-lg rounded-full shadow-[0_4px_30px_rgba(0,0,0,0.08)] border border-white/60 overflow-hidden">
          {/* Bottom Gold Accent Line */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[85%] h-[2px] bg-gradient-to-r from-transparent via-[#E5A853] to-transparent" />

          <div className="flex items-center justify-between px-3 sm:px-6 lg:px-8 py-3">
            {/* Left Navigation */}
            <div className="hidden lg:flex items-center gap-1 xl:gap-2 flex-1">
              {leftNavLinks.map((link) => (
                <Link
                  key={link.id}
                  to={link.path}
                  className={`relative px-4 xl:px-5 py-2 rounded-full text-sm font-medium tracking-wide transition-all duration-300 ${isActive(link.path)
                      ? 'bg-gradient-to-r from-[#E5A853] to-[#D4943D] text-white shadow-md'
                      : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100/80'
                    }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Center Logo */}
            <Link
              to="/"
              className="flex items-center justify-center mx-4 lg:mx-8"
            >
              <motion.img
                src={Logo}
                alt="Ek Raqm"
                className="h-10 w-10 sm:h-12 sm:w-12"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              />
            </Link>

            {/* Right Navigation */}
            <div className="hidden lg:flex items-center gap-1 xl:gap-2 flex-1 justify-end">
              {rightNavLinks.map((link) => (
                <Link
                  key={link.id}
                  to={link.path}
                  className={`relative px-4 xl:px-5 py-2 rounded-full text-sm font-medium tracking-wide transition-all duration-300 ${isActive(link.path)
                      ? 'bg-gradient-to-r from-[#E5A853] to-[#D4943D] text-white shadow-md'
                      : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100/80'
                    }`}
                >
                  {link.name}
                </Link>
              ))}

              {/* Search Icon */}
              <button
                className="p-2 ml-2 text-gray-600 hover:text-gray-900 transition-colors duration-200"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Cart Icon */}
              <Link
                to="/shop"
                className="relative p-2 text-gray-600 hover:text-gray-900 transition-colors duration-200"
                aria-label="Shopping Cart"
              >
                <ShoppingBag className="w-5 h-5" />
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#E5A853] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  0
                </span>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                className="p-2 text-gray-600 hover:text-gray-900 transition-colors duration-200"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>
              <Link
                to="/shop"
                className="relative p-2 text-gray-600 hover:text-gray-900 transition-colors duration-200"
                aria-label="Shopping Cart"
              >
                <ShoppingBag className="w-5 h-5" />
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#E5A853] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  0
                </span>
              </Link>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-gray-700 hover:text-gray-900 transition-colors duration-200"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-4 top-24 z-40 lg:hidden"
          >
            <div className="bg-white/95 backdrop-blur-lg rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
              <div className="flex flex-col p-6 gap-2">
                {allNavLinks.map((link, index) => (
                  <motion.div
                    key={link.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      to={link.path}
                      onClick={handleMobileNavClick}
                      className={`block text-left px-5 py-3 rounded-xl text-base font-medium tracking-wide transition-all duration-300 ${isActive(link.path)
                          ? 'bg-gradient-to-r from-[#E5A853] to-[#D4943D] text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                        }`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Overlay for mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 bg-black/20 backdrop-blur-sm lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;

