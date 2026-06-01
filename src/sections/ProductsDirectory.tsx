import React from 'react';
import { Scale, Eye, Droplets, Banknote, ArrowRight, Check } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';

interface ProductsDirectoryProps {
  onSelectCategory: (categoryId: string) => void;
  onEnquireClick: (categoryTitle: string) => void;
}

const CATEGORIES_DATA = [
  {
    id: 'weighing',
    title: 'Electronic Weighing Machines',
    desc: 'Precision industrial, commercial, and retail weighing scales. Government approved and certified for commercial use.',
    icon: <Scale className="w-8 h-8 text-primaryBlue dark:text-primaryBlue-light" />,
    features: ['High Accuracy Sensors', 'Heavy-Duty Platform Design', 'Easy User Calibration', 'Government Certified'],
    gradient: 'from-blue-500/10 to-indigo-500/10 dark:from-blue-500/5 dark:to-indigo-500/5'
  },
  {
    id: 'cctv',
    title: 'CCTV Surveillance Systems',
    desc: 'High-definition dome, bullet, IP, and wireless smart security cameras with 24/7 mobile monitoring.',
    icon: <Eye className="w-8 h-8 text-indigo-500" />,
    features: ['HD Recording & Night Vision', 'Live Mobile Monitoring', 'Instant Motion Alerts', 'Complete Local Backup'],
    gradient: 'from-indigo-500/10 to-purple-500/10 dark:from-indigo-500/5 dark:to-purple-500/5'
  },
  {
    id: 'ro',
    title: 'RO Water Purifiers',
    desc: 'Multi-stage RO+UV+UF residential and high-capacity commercial plants for guaranteed pure water.',
    icon: <Droplets className="w-8 h-8 text-sky-500" />,
    features: ['RO+UV+UF Pure Water', 'TDS Controller Included', 'Domestic & Commercial Plants', 'Low Maintenance Support'],
    gradient: 'from-sky-500/10 to-emerald-500/10 dark:from-sky-500/5 dark:to-emerald-500/5'
  },
  {
    id: 'counting',
    title: 'Note Counting Machines',
    desc: 'Super fast note counting devices with advanced ultraviolet and magnetic fake currency sensors.',
    icon: <Banknote className="w-8 h-8 text-emerald-500" />,
    features: ['Fast Note Counting', 'UV/MG Counterfeit Sensors', 'LED Batch/Add Displays', 'Durable Construction'],
    gradient: 'from-emerald-500/10 to-teal-500/10 dark:from-emerald-500/5 dark:to-teal-500/5'
  }
];

export const ProductsDirectory: React.FC<ProductsDirectoryProps> = ({
  onSelectCategory,
  onEnquireClick
}) => {
  return (
    <div className="w-full py-16 sm:py-24 px-5 sm:px-8 md:px-10">
      {/* Background Soft Glows */}
      <div className="absolute top-10 left-1/4 w-[35vw] h-[35vw] rounded-full bg-primaryBlue/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[35vw] h-[35vw] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col items-center">
        {/* Page Heading */}
        <div className="mb-16 text-center max-w-3xl">
          <FadeIn delay={0.1} y={30}>
            <span className="text-primaryBlue dark:text-primaryBlue-light font-bold text-xs uppercase tracking-widest mb-3 block">
              Orient Scale Catalogue
            </span>
          </FadeIn>
          <FadeIn delay={0.15} y={30}>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight leading-tight mb-4">
              Our Products &amp; Equipment
            </h1>
          </FadeIn>
          <FadeIn delay={0.2} y={30}>
            <p className="text-sm sm:text-base text-textLight/60 dark:text-textDark/60 font-light leading-relaxed">
              Orient Scale Company is Shikohabad&apos;s leading distributor of premium business scales, high-definition security surveillance setups, commercial water purification plants, and automatic currency registers.
            </p>
          </FadeIn>
        </div>

        {/* Categories Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          {CATEGORIES_DATA.map((cat, idx) => (
            <FadeIn
              key={cat.id}
              delay={0.2 + idx * 0.1}
              y={30}
              className={`relative group flex flex-col justify-between p-8 sm:p-10 rounded-[32px] border border-black/5 dark:border-white/5 bg-gradient-to-br ${cat.gradient} bg-white dark:bg-cardDark shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden text-left`}
            >
              {/* Category Inner */}
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="p-4 rounded-2xl bg-white dark:bg-white/5 border border-black/5 dark:border-white/5 shadow-sm group-hover:scale-110 transition-transform duration-300">
                    {cat.icon}
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-textLight/30 dark:text-textDark/30">
                    Category 0{idx + 1}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black uppercase text-textLight dark:text-textDark tracking-tight mb-4 group-hover:text-primaryBlue dark:group-hover:text-primaryBlue-light transition-colors duration-200">
                  {cat.title}
                </h3>

                <p className="text-xs sm:text-sm text-textLight/60 dark:text-textDark/60 font-light leading-relaxed mb-6">
                  {cat.desc}
                </p>

                {/* Highlights List */}
                <div className="flex flex-col gap-3 mb-8 border-t border-black/5 dark:border-white/5 pt-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-textLight/80 dark:text-textDark/80 mb-1">
                    Key Highlights
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {cat.features.map((feat, fidx) => (
                      <div key={fidx} className="flex gap-2 items-center text-xs text-textLight/70 dark:text-textDark/70">
                        <div className="p-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 flex-shrink-0">
                          <Check className="w-3 h-3" />
                        </div>
                        <span className="font-medium">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mt-4 w-full">
                <button
                  onClick={() => onSelectCategory(cat.id)}
                  className="flex-1 bg-primaryBlue hover:bg-primaryBlue-light text-white font-bold uppercase tracking-wider text-xs py-4 px-6 rounded-xl transition-all cursor-pointer shadow-md hover:shadow-lg flex items-center justify-center gap-2 group/btn"
                >
                  View Products
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => onEnquireClick(cat.title)}
                  className="flex-1 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-textLight dark:text-textDark font-bold uppercase tracking-wider text-xs py-4 px-6 rounded-xl transition-all cursor-pointer border border-black/5 dark:border-white/5 flex items-center justify-center"
                >
                  Quick Inquiry
                </button>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
};
export default ProductsDirectory;
