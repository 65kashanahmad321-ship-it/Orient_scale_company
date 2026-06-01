import React from 'react';
import { motion } from 'framer-motion';
import { Scale, Eye, Droplets, Banknote, ArrowRight } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';

interface HeroSectionProps {
  onExploreClick: () => void;
  onContactClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreClick, onContactClick }) => {
  const floatingCards = [
    {
      title: 'Digital Weighing Machine',
      desc: 'Precision tabletop, industrial & retail scales.',
      icon: <Scale className="w-8 h-8 text-primaryBlue dark:text-primaryBlue-light" />,
      delay: 0,
      floatDuration: 5,
    },
    {
      title: 'CCTV Security Camera',
      desc: 'HD bullet, dome, and IP camera systems.',
      icon: <Eye className="w-8 h-8 text-indigo-500" />,
      delay: 0.2,
      floatDuration: 6,
    },
    {
      title: 'RO Water Purifier',
      desc: 'Advanced domestic & commercial filtration plants.',
      icon: <Droplets className="w-8 h-8 text-sky-500" />,
      delay: 0.4,
      floatDuration: 5.5,
    },
    {
      title: 'Note Counting Machine',
      desc: 'Bank grade counting with fake note detection.',
      icon: <Banknote className="w-8 h-8 text-emerald-500" />,
      delay: 0.6,
      floatDuration: 4.8,
    },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex flex-col justify-center items-center overflow-hidden bg-lightBg dark:bg-darkBg text-textLight dark:text-textDark pt-24 pb-16 sm:py-32 px-5 sm:px-8 transition-colors duration-300"
    >
      {/* Background Image with Dynamic Blur Mask */}
      <div className="absolute inset-0 z-0">
        <img
          src="/shop_photo.png"
          alt="Orient Scale Company Shop Front"
          className="w-full h-full object-cover object-center scale-105 select-none opacity-20 dark:opacity-15"
        />
        {/* Dynamic semi-transparent color mask to ensure readability */}
        <div className="absolute inset-0 bg-lightBg/60 dark:bg-darkBg/70 backdrop-blur-[2px] transition-colors duration-300" />
        
        {/* Soft Radial Gradients for premium styling */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[35vw] h-[35vw] rounded-full bg-primaryBlue/10 dark:bg-primaryBlue/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[35vw] h-[35vw] rounded-full bg-indigo-500/10 dark:bg-indigo-500/5 blur-[120px] pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 sm:gap-16 w-full z-10">
        
        {/* Left Side: Typography */}
        <div className="w-full lg:w-1/2 flex flex-col items-start text-left max-w-2xl">
          <FadeIn delay={0.1} y={30}>
            <span className="inline-block bg-primaryBlue/10 dark:bg-primaryBlue/20 text-primaryBlue dark:text-primaryBlue-light font-bold text-xs uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
              Precision. Security. Purity.
            </span>
          </FadeIn>

          <FadeIn delay={0.2} y={30}>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[2.7rem] xl:text-[3.3rem] font-black uppercase tracking-tight leading-[1.1] mb-6">
              Trusted Electronic Weighing &amp; Security Solutions <span className="hero-heading block">in Shikohabad</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.3} y={30}>
            <p className="text-sm sm:text-base md:text-lg text-textLight/70 dark:text-textDark/70 font-light leading-relaxed mb-10 max-w-xl">
              Providing high-quality Electronic Weight Machines, CCTV Cameras, RO Water Purifiers, and Note Counting Machines with Installation, Service, and Support.
            </p>
          </FadeIn>

          <FadeIn delay={0.4} y={30} className="w-full sm:w-auto">
            <div className="flex flex-col sm:flex-row gap-4 w-full">
              <button
                onClick={onExploreClick}
                className="w-full sm:w-auto bg-primaryBlue hover:bg-primaryBlue-light text-white font-bold uppercase tracking-wider text-sm px-8 py-4 rounded-xl flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-primaryBlue/20 transition-all cursor-pointer group"
              >
                Explore Products
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button
                onClick={onContactClick}
                className="w-full sm:w-auto border border-black/10 dark:border-white/10 hover:border-primaryBlue/40 dark:hover:border-primaryBlue-light/40 bg-white/40 dark:bg-white/5 hover:bg-white/80 dark:hover:bg-white/10 text-textLight dark:text-textDark font-bold uppercase tracking-wider text-sm px-8 py-4 rounded-xl flex items-center justify-center transition-all cursor-pointer backdrop-blur-sm"
              >
                Contact Us
              </button>
            </div>
          </FadeIn>
        </div>

        {/* Right Side: Floating Illustration Cards */}
        <div className="w-full lg:w-1/2 flex justify-center items-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-lg">
            {floatingCards.map((card, idx) => (
              <FadeIn key={idx} delay={0.2 + idx * 0.15} y={40} className="w-full">
                <motion.div
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: card.floatDuration,
                    repeat: Infinity,
                    repeatType: 'reverse',
                    ease: 'easeInOut',
                    delay: card.delay,
                  }}
                  className="rounded-3xl border border-black/5 dark:border-white/5 bg-[#FFFFFF]/60 dark:bg-[#161616]/60 p-6 flex flex-col items-start text-left shadow-md hover:shadow-xl hover:border-primaryBlue/20 dark:hover:border-primaryBlue-light/20 backdrop-blur-md transition-all duration-300"
                >
                  <div className="p-3 rounded-2xl bg-black/[0.03] dark:bg-white/[0.03] border border-black/5 dark:border-white/5 mb-4 flex items-center justify-center">
                    {card.icon}
                  </div>
                  <h3 className="font-extrabold uppercase tracking-wide text-sm sm:text-base mb-1">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-textLight/60 dark:text-textDark/60 font-light leading-snug">
                    {card.desc}
                  </p>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
export default HeroSection;
