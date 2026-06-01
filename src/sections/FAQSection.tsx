import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    question: 'How often should electronic weighing scales be calibrated?',
    answer: 'For commercial and retail shops, we recommend getting scales calibrated once a year or every six months if the scale is heavily used. Precision jeweller scales or industrial platform scales should be calibrated more frequently. We offer official stamp certification and standard weight test calibrations.'
  },
  {
    question: 'Can I monitor my CCTV camera feed on my mobile phone?',
    answer: 'Yes! All modern bullet, dome, IP, and WiFi cameras we install support live mobile viewing. Our installation team will configure the DVR/NVR network settings and install the official app on your Android or iOS devices so you can monitor your property from anywhere.'
  },
  {
    question: 'How often does an RO water purifier need filter replacements?',
    answer: 'Generally, domestic RO sedimentation and pre-carbon filters should be replaced every 6 to 12 months, depending on the input water TDS level and usage. The RO membrane can last 1.5 to 2 years. We provide regular servicing, filter updates, and water purity testing.'
  },
  {
    question: 'Do you offer Annual Maintenance Contracts (AMC)?',
    answer: 'Yes, we provide customizable AMC support contracts for businesses, warehouses, schools, and factories. Our AMC covers regular service visits, emergency support checkups, and discount on replacement parts for weighing scales, CCTV setups, and commercial RO plants.'
  },
  {
    question: 'Do you sell currency counting machines with fake note detection?',
    answer: 'Absolutely. We deal in bank-grade note counters equipped with advanced Ultraviolet (UV), Magnetic (MG), and Infrared (IR) scanning sensors that immediately stop the machine and sound an alarm if a counterfeit or double-note is detected.'
  }
];

interface FAQAccordionItemProps {
  faq: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}

const FAQAccordionItem: React.FC<FAQAccordionItemProps> = ({ faq, isOpen, onToggle }) => {
  return (
    <div className="border-b border-black/5 dark:border-white/5 py-4 w-full">
      <button
        onClick={onToggle}
        className="w-full flex justify-between items-center text-left py-3 font-extrabold uppercase tracking-wide text-xs sm:text-sm text-textLight dark:text-textDark hover:text-primaryBlue dark:hover:text-primaryBlue-light transition-colors cursor-pointer"
      >
        <span>{faq.question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-5 h-5 text-textLight/55 dark:text-textDark/55" />
        </motion.div>
      </button>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="text-xs sm:text-sm font-light text-textLight/70 dark:text-textDark/70 leading-relaxed pb-4 pr-6">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const FAQSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const handleToggle = (idx: number) => {
    setOpenIdx(prev => (prev === idx ? null : idx));
  };

  return (
    <section className="relative w-full bg-[#FFFFFF] dark:bg-[#121212] text-textLight dark:text-textDark px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 transition-colors duration-300 overflow-hidden border-t border-black/5 dark:border-white/5">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        {/* Section Heading */}
        <div className="mb-12 text-center max-w-2xl">
          <FadeIn delay={0.1} y={30}>
            <span className="text-primaryBlue dark:text-primaryBlue-light font-bold text-xs uppercase tracking-widest mb-3 block">
              Support Center
            </span>
          </FadeIn>
          <FadeIn delay={0.15} y={30}>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight leading-tight mb-4">
              Frequently Asked Questions
            </h2>
          </FadeIn>
        </div>

        {/* FAQs Accordion */}
        <FadeIn delay={0.2} y={30} className="w-full">
          <div className="border-t border-black/5 dark:border-white/5 flex flex-col w-full">
            {FAQS.map((faq, idx) => (
              <FAQAccordionItem
                key={idx}
                faq={faq}
                isOpen={openIdx === idx}
                onToggle={() => handleToggle(idx)}
              />
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
export default FAQSection;
