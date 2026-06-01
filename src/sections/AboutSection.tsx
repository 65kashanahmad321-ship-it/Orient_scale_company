import React from 'react';
import { ShieldCheck, Settings, Users, Star } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';

interface AboutSectionProps {
  id?: string;
  onExploreProducts?: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ id = 'about', onExploreProducts }) => {
  const values = [
    {
      title: 'Reliable Products',
      desc: 'All our electronic scales, cameras, and RO systems are sourced from trusted genuine manufacturers.',
      icon: <ShieldCheck className="w-5 h-5 text-primaryBlue dark:text-primaryBlue-light" />
    },
    {
      title: 'Expert Installation',
      desc: 'Experienced technical team handles precise installation, wiring, and custom system setups.',
      icon: <Settings className="w-5 h-5 text-indigo-500" />
    },
    {
      title: 'Customer Satisfaction',
      desc: 'Dedicated to offering prompt maintenance, calibration services, and customer care support.',
      icon: <Users className="w-5 h-5 text-emerald-500" />
    }
  ];

  return (
    <section
      id={id}
      className="relative w-full bg-[#FFFFFF] dark:bg-[#121212] text-textLight dark:text-textDark px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 transition-colors duration-300 overflow-hidden"
    >
      {/* Background soft gradients */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[35vw] h-[35vw] rounded-full bg-primaryBlue/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 sm:gap-16 w-full relative">
        
        {/* Left Column: Description & Business Highlights */}
        <div className="w-full lg:w-1/2 flex flex-col text-left">
          <FadeIn delay={0.1} y={30}>
            <span className="text-primaryBlue dark:text-primaryBlue-light font-bold text-xs uppercase tracking-widest mb-3 block">
              Established 2017
            </span>
          </FadeIn>

          <FadeIn delay={0.15} y={30}>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight leading-tight mb-6">
              About Orient Scale Company
            </h2>
          </FadeIn>

          <FadeIn delay={0.2} y={30}>
            <p className="text-sm sm:text-base text-textLight/70 dark:text-textDark/70 font-light leading-relaxed mb-8">
              Orient Scale Company is a trusted supplier and service provider in Shikohabad, offering high-quality Electronic Weighing Machines, CCTV Surveillance Systems, RO Water Purifiers, and Note Counting Machines. We focus on delivering reliable products, professional installation, maintenance services, and customer satisfaction.
            </p>
          </FadeIn>

          {/* Key values list */}
          <div className="flex flex-col gap-5 sm:gap-6 mb-8">
            {values.map((item, idx) => (
              <FadeIn key={idx} delay={0.25 + idx * 0.1} y={20}>
                <div className="flex gap-4 items-start">
                  <div className="p-2.5 rounded-xl bg-black/[0.03] dark:bg-white/[0.03] border border-black/5 dark:border-white/5 flex-shrink-0 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div className="flex flex-col">
                    <h4 className="text-sm sm:text-base font-extrabold uppercase tracking-wide text-textLight dark:text-textDark">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-textLight/60 dark:text-textDark/60 font-light mt-0.5 leading-snug">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.5} y={20}>
            <button
              onClick={onExploreProducts}
              className="bg-primaryBlue hover:bg-primaryBlue-light text-white font-bold uppercase tracking-wider text-xs px-6 py-3.5 rounded-xl hover:shadow-lg transition-all cursor-pointer inline-flex"
            >
              Our Product Range
            </button>
          </FadeIn>
        </div>

        {/* Right Column: Visual Showcase Card */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <FadeIn delay={0.3} y={40} className="w-full max-w-md">
            <div className="relative rounded-3xl border border-black/10 dark:border-white/10 bg-lightBg dark:bg-cardDark p-8 sm:p-10 shadow-xl overflow-hidden group">
              {/* Decorative gradient corner */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primaryBlue to-indigo-500 opacity-20 blur-xl group-hover:scale-125 transition-transform duration-500" />
              
              <div className="flex flex-col items-start text-left relative">
                <Star className="w-8 h-8 text-primaryBlue dark:text-primaryBlue-light mb-6 animate-pulse" />
                <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight text-textLight dark:text-textDark mb-4">
                  Why local businesses trust us
                </h3>
                <p className="text-xs sm:text-sm text-textLight/60 dark:text-textDark/60 font-light leading-relaxed mb-6">
                  Based in Shikohabad, we provide quick dispatch and on-site support. Our teams are always nearby to support grocery stores, retail networks, and commercial factories with zero-downtime maintenance and swift calibration checks.
                </p>
                <div className="flex gap-8 border-t border-black/10 dark:border-white/10 pt-6 w-full">
                  <div>
                    <span className="block text-2xl sm:text-3xl font-black text-primaryBlue dark:text-primaryBlue-light leading-none">100%</span>
                    <span className="text-[10px] sm:text-xs uppercase tracking-widest text-textLight/40 dark:text-textDark/40 mt-1 block">Genuine Products</span>
                  </div>
                  <div>
                    <span className="block text-2xl sm:text-3xl font-black text-indigo-500 leading-none">24/7</span>
                    <span className="text-[10px] sm:text-xs uppercase tracking-widest text-textLight/40 dark:text-textDark/40 mt-1 block">Support Request</span>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

      </div>
    </section>
  );
};
export default AboutSection;
