import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, CheckCircle2 } from 'lucide-react';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName?: string;
}

const PRODUCT_CATEGORIES = [
  'Electronic Weighing Machines',
  'CCTV Surveillance Systems',
  'RO Water Purifiers',
  'Note Counting Machines',
  'Other Services'
];

export const InquiryModal: React.FC<InquiryModalProps> = ({ isOpen, onClose, productName = '' }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    product: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Set the product field whenever productName changes
  useEffect(() => {
    if (productName) {
      setFormData(prev => ({ ...prev, product: productName }));
    }
  }, [productName]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert("Please fill in your Name and Phone Number");
      return;
    }
    setLoading(true);

    const messageText = `Hello Orient Scale Company,\n\nI would like to enquire about your products/services. Here are my details:\n\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Product of Interest:* ${formData.product || 'General Inquiry'}\n*Message:* ${formData.message || 'No additional details provided.'}\n\nPlease get back to me. Thank you!`;
    const whatsappUrl = `https://wa.me/919837846146?text=${encodeURIComponent(messageText)}`;
    
    window.open(whatsappUrl, '_blank');

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', phone: '', product: '', message: '' });
      setTimeout(() => {
        setSubmitted(false);
        onClose();
      }, 2500);
    }, 800);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-white/10 dark:border-white/5 bg-[#FFFFFF]/90 dark:bg-[#161616]/90 p-6 sm:p-8 shadow-2xl backdrop-blur-xl transition-colors duration-300"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute right-4 top-4 p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 text-textLight/60 dark:text-textDark/60 hover:text-textLight dark:hover:text-textDark transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              /* Success View */
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                <CheckCircle2 className="w-16 h-16 text-green-500 mb-4 animate-bounce" />
                <h3 className="text-2xl font-bold text-textLight dark:text-textDark mb-2">
                  Inquiry Submitted!
                </h3>
                <p className="text-textLight/70 dark:text-textDark/70 text-sm max-w-sm">
                  Thank you for contacting Orient Scale Company. Our team will call you back shortly.
                </p>
              </motion.div>
            ) : (
              /* Form View */
              <div>
                <h3 className="text-2xl font-extrabold uppercase text-primaryBlue dark:text-primaryBlue-light tracking-wide mb-2 text-left">
                  Send Product Inquiry
                </h3>
                <p className="text-xs sm:text-sm text-textLight/70 dark:text-textDark/70 mb-6 text-left">
                  Fill in your details below and we will contact you with special pricing and information.
                </p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left">
                  {/* Name */}
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-textLight/80 dark:text-textDark/80 uppercase tracking-wider">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="w-full bg-white/50 dark:bg-black/20 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-textLight dark:text-textDark placeholder-textLight/40 dark:placeholder-textDark/30 focus:border-primaryBlue dark:focus:border-primaryBlue-light focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-textLight/80 dark:text-textDark/80 uppercase tracking-wider">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your 10-digit number"
                      className="w-full bg-white/50 dark:bg-black/20 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-textLight dark:text-textDark placeholder-textLight/40 dark:placeholder-textDark/30 focus:border-primaryBlue dark:focus:border-primaryBlue-light focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Product Dropdown */}
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-textLight/80 dark:text-textDark/80 uppercase tracking-wider">
                      Product Interest
                    </label>
                    <select
                      name="product"
                      value={formData.product}
                      onChange={handleChange}
                      className="w-full bg-white/50 dark:bg-black/20 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-textLight dark:text-textDark focus:border-primaryBlue dark:focus:border-primaryBlue-light focus:outline-none transition-colors"
                    >
                      <option value="" className="text-black dark:text-white bg-white dark:bg-[#161616]">
                        -- Select Product Category --
                      </option>
                      {PRODUCT_CATEGORIES.map(cat => (
                        <option
                          key={cat}
                          value={cat}
                          className="text-black dark:text-white bg-white dark:bg-[#161616]"
                        >
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-textLight/80 dark:text-textDark/80 uppercase tracking-wider">
                      Your Message / Details
                    </label>
                    <textarea
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Let us know your specifications or requirements..."
                      className="w-full bg-white/50 dark:bg-black/20 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-textLight dark:text-textDark placeholder-textLight/40 dark:placeholder-textDark/30 focus:border-primaryBlue dark:focus:border-primaryBlue-light focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-primaryBlue hover:bg-primaryBlue-light disabled:bg-primaryBlue/50 text-white font-semibold uppercase tracking-wider py-4 rounded-xl flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-primaryBlue/20 transition-all cursor-pointer mt-2"
                  >
                    {loading ? (
                      <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Inquiry
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
