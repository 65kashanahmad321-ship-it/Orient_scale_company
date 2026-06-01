import React from 'react';
import {
  ShoppingBag,
  Store,
  ShoppingCart,
  Factory,
  Warehouse,
  HeartPulse,
  School,
  Building,
  Landmark,
  Utensils
} from 'lucide-react';
import { FadeIn } from '../components/FadeIn';

interface IndustryItem {
  name: string;
  desc: string;
  icon: React.ReactNode;
}

const INDUSTRIES: IndustryItem[] = [
  {
    name: 'Retail Shops',
    desc: 'Counter scale weighings and billing cameras.',
    icon: <ShoppingBag className="w-5 h-5 text-primaryBlue dark:text-primaryBlue-light" />
  },
  {
    name: 'Grocery Stores',
    desc: 'High-accuracy scales for grains and spices.',
    icon: <Store className="w-5 h-5 text-indigo-500" />
  },
  {
    name: 'Supermarkets',
    desc: 'Multi-counter barcode scales & CCTV networks.',
    icon: <ShoppingCart className="w-5 h-5 text-sky-500" />
  },
  {
    name: 'Factories',
    desc: 'Heavy-duty weighing platforms and safety setups.',
    icon: <Factory className="w-5 h-5 text-emerald-500" />
  },
  {
    name: 'Warehouses',
    desc: 'High-capacity platform indicators & secure entries.',
    icon: <Warehouse className="w-5 h-5 text-amber-500" />
  },
  {
    name: 'Hospitals',
    desc: 'Clean RO drinking water plants & security cameras.',
    icon: <HeartPulse className="w-5 h-5 text-rose-500" />
  },
  {
    name: 'Schools',
    desc: 'High-volume drinking water plants & campus CCTV.',
    icon: <School className="w-5 h-5 text-teal-500" />
  },
  {
    name: 'Offices',
    desc: 'Water purifiers, entry security, and cash counters.',
    icon: <Building className="w-5 h-5 text-violet-500" />
  },
  {
    name: 'Banks',
    desc: 'Bank-grade note counting and security monitoring.',
    icon: <Landmark className="w-5 h-5 text-primaryBlue-dark" />
  },
  {
    name: 'Restaurants',
    desc: 'Kitchen ingredient weighing scales & clean water ROs.',
    icon: <Utensils className="w-5 h-5 text-orange-500" />
  }
];

export const IndustriesServed: React.FC = () => {
  return (
    <section className="relative w-full bg-[#FFFFFF] dark:bg-[#121212] text-textLight dark:text-textDark px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 transition-colors duration-300 overflow-hidden border-t border-black/5 dark:border-white/5">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[30vw] h-[30vw] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col items-center">
        {/* Section Heading */}
        <div className="mb-16 text-center max-w-2xl">
          <FadeIn delay={0.1} y={30}>
            <span className="text-primaryBlue dark:text-primaryBlue-light font-bold text-xs uppercase tracking-widest mb-3 block">
              Market Presence
            </span>
          </FadeIn>
          <FadeIn delay={0.15} y={30}>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight leading-tight mb-4">
              Industries We Serve
            </h2>
          </FadeIn>
          <FadeIn delay={0.2} y={30}>
            <p className="text-sm text-textLight/60 dark:text-textDark/60 font-light leading-relaxed">
              From commercial banks requiring note counters to heavy-duty factories requiring platform weighing scales, we provide customized equipment setups.
            </p>
          </FadeIn>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 w-full">
          {INDUSTRIES.map((ind, idx) => (
            <FadeIn
              key={idx}
              delay={0.1 + idx * 0.05}
              y={30}
              className="bg-lightBg dark:bg-cardDark p-5 rounded-3xl border border-black/5 dark:border-white/5 shadow-sm hover:shadow-md hover:border-primaryBlue/15 dark:hover:border-primaryBlue-light/15 flex flex-col items-start text-left transition-all duration-300 group cursor-default"
            >
              {/* Icon */}
              <div className="p-3 rounded-2xl bg-[#FFFFFF] dark:bg-black/10 border border-black/5 dark:border-white/5 mb-4 group-hover:scale-110 transition-transform duration-300">
                {ind.icon}
              </div>
              
              {/* Title & Description */}
              <h4 className="font-extrabold uppercase tracking-wide text-xs sm:text-sm mb-1.5 text-textLight dark:text-textDark">
                {ind.name}
              </h4>
              <p className="text-[11px] sm:text-xs text-textLight/50 dark:text-textDark/50 font-light leading-snug">
                {ind.desc}
              </p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
export default IndustriesServed;
