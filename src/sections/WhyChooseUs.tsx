import React, { useState, useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';
import { Award, Users, Zap, BadgePercent, BadgeCheck, Wrench } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';

interface CounterProps {
  value: number;
  suffix?: string;
  duration?: number;
}

const Counter: React.FC<CounterProps> = ({ value, suffix = '', duration = 1500 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;

    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * value));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [value, duration, isInView]);

  return <span ref={ref}>{count}{suffix}</span>;
};

interface WhyChooseUsProps {
  id?: string;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ id = 'why-choose-us' }) => {
  const stats = [
    {
      label: 'Happy Customers',
      value: 1000,
      suffix: '+',
      icon: <Users className="w-6 h-6 text-primaryBlue dark:text-primaryBlue-light" />
    },
    {
      label: 'Years Experience',
      value: 10,
      suffix: '+',
      icon: <Award className="w-6 h-6 text-indigo-500" />
    },
    {
      label: 'Fast Support (Hrs)',
      value: 2,
      suffix: ' Hrs',
      icon: <Zap className="w-6 h-6 text-amber-500" />
    }
  ];

  const highlights = [
    {
      title: 'Genuine Products Only',
      desc: 'We supply high-grade certified equipment directly from leading original brands.',
      icon: <BadgeCheck className="w-6 h-6 text-primaryBlue dark:text-primaryBlue-light" />
    },
    {
      title: 'Affordable Pricing',
      desc: 'Get standard wholesale & retail rates without middleman commissions.',
      icon: <BadgePercent className="w-6 h-6 text-emerald-500" />
    },
    {
      title: 'Expert Service Engineers',
      desc: 'On-call maintenance specialists, scale calibrators, and CCTV camera experts.',
      icon: <Wrench className="w-6 h-6 text-indigo-500" />
    }
  ];

  return (
    <section
      id={id}
      className="relative w-full bg-lightBg dark:bg-darkBg text-textLight dark:text-textDark px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 transition-colors duration-300 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 sm:gap-16 items-center w-full">
        
        {/* Left Side: Stats (Large display counters) */}
        <div className="w-full lg:w-1/2 flex flex-col gap-6 items-start text-left">
          <FadeIn delay={0.1} y={30}>
            <span className="text-primaryBlue dark:text-primaryBlue-light font-bold text-xs uppercase tracking-widest mb-3 block">
              Why Choose Us
            </span>
          </FadeIn>
          <FadeIn delay={0.15} y={30}>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight leading-tight mb-8">
              We focus on precision, security, and purity
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full pt-4">
            {stats.map((stat, idx) => (
              <FadeIn
                key={idx}
                delay={0.2 + idx * 0.1}
                y={30}
                className="bg-[#FFFFFF] dark:bg-cardDark p-6 rounded-3xl border border-black/5 dark:border-white/5 shadow-sm text-center flex flex-col items-center justify-center transition-colors duration-300"
              >
                <div className="p-3 rounded-2xl bg-black/[0.03] dark:bg-white/[0.03] mb-4">
                  {stat.icon}
                </div>
                <h4 className="text-2xl sm:text-3xl font-black text-textLight dark:text-textDark leading-none mb-2">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </h4>
                <p className="text-[10px] sm:text-xs uppercase tracking-widest text-textLight/50 dark:text-textDark/50 font-semibold">
                  {stat.label}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Right Side: Highlighting Pillars list */}
        <div className="w-full lg:w-1/2 flex flex-col gap-5 sm:gap-6 text-left">
          {highlights.map((item, idx) => (
            <FadeIn
              key={idx}
              delay={0.25 + idx * 0.15}
              y={30}
              className="bg-[#FFFFFF] dark:bg-cardDark p-6 rounded-3xl border border-black/5 dark:border-white/5 shadow-sm hover:shadow-md hover:border-primaryBlue/15 dark:hover:border-primaryBlue-light/15 flex gap-4 items-start transition-all duration-300"
            >
              <div className="p-3 rounded-2xl bg-black/[0.03] dark:bg-white/[0.03] border border-black/5 dark:border-white/5 flex-shrink-0 flex items-center justify-center">
                {item.icon}
              </div>
              <div className="flex flex-col">
                <h3 className="text-base sm:text-lg font-extrabold uppercase tracking-wide text-textLight dark:text-textDark">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-textLight/60 dark:text-textDark/60 font-light mt-1.5 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  );
};
export default WhyChooseUs;
