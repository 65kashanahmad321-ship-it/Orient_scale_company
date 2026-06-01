import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, Menu, X, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Logo } from '../components/Logo';

interface NavbarProps {
  onNavClick: (sectionId: string) => void;
  currentPage: 'home' | 'products';
}

const NAV_LINKS = [
  { label: 'Home', target: 'home' },
  { label: 'Products', target: 'products' },
  { label: 'Services', target: 'services' },
  { label: 'About Us', target: 'about' },
  { label: 'Why Us', target: 'why-choose-us' },
  { label: 'Testimonials', target: 'testimonials' },
  { label: 'Contact', target: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onNavClick, currentPage }) => {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (target: string) => {
    setIsOpen(false);
    onNavClick(target);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 border-b ${
          isScrolled
            ? 'bg-[#FFFFFF]/85 dark:bg-[#0C0C0C]/85 backdrop-blur-md py-3 shadow-lg border-black/5 dark:border-white/5'
            : 'bg-[#FFFFFF]/35 dark:bg-[#0C0C0C]/40 backdrop-blur-sm py-4 border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex justify-between items-center w-full">
          {/* Logo */}
          <div
            onClick={() => handleClick('home')}
            className="cursor-pointer group"
          >
            <Logo />
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {NAV_LINKS.map(link => {
              const isActive = (currentPage === 'products' && link.target === 'products') || (currentPage === 'home' && link.target === 'home');
              return (
                <button
                  key={link.target}
                  onClick={() => handleClick(link.target)}
                  className={`text-sm font-medium uppercase tracking-wider transition-colors cursor-pointer ${
                    isActive
                      ? 'text-primaryBlue dark:text-primaryBlue-light font-semibold'
                      : 'text-textLight/70 dark:text-textDark/70 hover:text-primaryBlue dark:hover:text-primaryBlue-light'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          {/* Controls & CTA */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-full hover:bg-black/5 dark:hover:bg-white/5 text-textLight dark:text-textDark transition-colors cursor-pointer"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* CTA Button */}
            <a
              href="tel:+919837846146"
              className="flex items-center gap-2 bg-primaryBlue hover:bg-primaryBlue-light text-white font-semibold uppercase tracking-wider text-sm px-6 py-2.5 rounded-full hover:shadow-lg hover:shadow-primaryBlue/20 transition-all cursor-pointer"
            >
              <PhoneCall className="w-4 h-4" />
              Call Now
            </a>
          </div>

          {/* Mobile Right Icons */}
          <div className="lg:hidden flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 text-textLight dark:text-textDark transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Hamburger Trigger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 text-textLight dark:text-textDark transition-colors cursor-pointer"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[65px] sm:top-[75px] left-0 w-full z-30 bg-[#FFFFFF]/95 dark:bg-[#0C0C0C]/95 backdrop-blur-lg border-b border-black/5 dark:border-white/5 shadow-2xl py-6 flex flex-col items-center gap-4 lg:hidden transition-colors duration-300"
          >
            {NAV_LINKS.map(link => {
              const isActive = (currentPage === 'products' && link.target === 'products') || (currentPage === 'home' && link.target === 'home');
              return (
                <button
                  key={link.target}
                  onClick={() => handleClick(link.target)}
                  className={`w-full text-center py-2 text-base font-semibold uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'text-primaryBlue dark:text-primaryBlue-light font-bold'
                      : 'text-textLight/80 dark:text-textDark/80 hover:text-primaryBlue dark:hover:text-primaryBlue-light'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
            
            {/* Mobile Call CTA */}
            <a
              href="tel:+919837846146"
              className="flex items-center justify-center gap-2 bg-primaryBlue hover:bg-primaryBlue-light text-white font-semibold uppercase tracking-wider text-sm px-8 py-3 rounded-full hover:shadow-lg w-[80%] max-w-[300px] transition-all cursor-pointer mt-2"
            >
              <PhoneCall className="w-4 h-4" />
              Call Now
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
