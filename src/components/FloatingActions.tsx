import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, ArrowUp } from 'lucide-react';

export const FloatingActions: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      {/* Back to Top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            onClick={scrollToTop}
            className="p-3.5 sm:p-4 rounded-full bg-primaryBlue hover:bg-primaryBlue-light text-white shadow-xl hover:shadow-primaryBlue/20 cursor-pointer transition-all duration-300 border border-white/10"
            title="Scroll to Top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating Click-to-Call */}
      <motion.a
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        href="tel:+919837846146"
        className="p-3.5 sm:p-4 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl hover:shadow-emerald-600/20 cursor-pointer transition-all duration-300 border border-white/10 flex items-center justify-center"
        title="Call Us Now"
      >
        <Phone className="w-5 h-5" />
      </motion.a>

      {/* Floating WhatsApp */}
      <motion.a
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        href="https://wa.me/919837846146?text=Hi,%20I'm%20interested%20in%20weighing%20scales%20/%20security%20systems%20for%20my%20business."
        target="_blank"
        rel="noreferrer"
        className="p-3.5 sm:p-4 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white shadow-xl hover:shadow-emerald-500/20 cursor-pointer transition-all duration-300 border border-white/10 flex items-center justify-center"
        title="Chat on WhatsApp"
      >
        {/* SVG WhatsApp Logo */}
        <svg
          className="w-5 h-5 fill-current"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008 0c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997a11.866 11.866 0 0 1-5.696-1.468L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436.002 9.858-4.42 9.86-9.864.003-2.637-1.03-5.114-2.905-6.99C16.55 1.87 14.077 1.83 12.012 1.83c-5.439 0-9.859 4.418-9.86 9.859a9.808 9.808 0 0 0 1.502 5.17L2.68 21.33l4.967-1.303l.001.002.001-.002-.002.001zM17.65 14.3c-.31-.156-1.84-.908-2.127-1.01-.288-.103-.498-.156-.708.156-.21.312-.814 1.03-1 .124-.183-.312-.367-.62-.647-.722-.28-.103-1.222-.45-2.093-1.23-.678-.596-1.136-1.333-1.27-1.564-.132-.232-.014-.357.103-.473.106-.103.23-.27.347-.405.115-.135.155-.23.23-.384.078-.154.038-.288-.018-.403-.057-.113-.5-.124-.68-.157-.17-.033-.49-.102-.708.155-.22.257-.84.823-.84 2.01 0 1.187.863 2.33 1.01 2.502.148.172 1.69 2.583 4.103 3.623.57.246 1.018.394 1.366.505.578.183 1.103.157 1.52.095.46-.068 1.84-.753 2.1-1.444.26-.69.26-1.284.184-1.405-.078-.124-.288-.23-.6-.385z" />
        </svg>
      </motion.a>
    </div>
  );
};
