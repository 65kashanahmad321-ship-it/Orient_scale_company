import React from 'react';
import { Scale, Eye, Droplets, Banknote, ShieldAlert, BadgeInfo } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';

interface ServicesSectionProps {
  id?: string;
  onEnquireClick: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ id = 'services', onEnquireClick }) => {
  const serviceList = [
    {
      title: 'Weighing Scale Services',
      desc: 'Expert installation, electronic calibration using certified standard weights, and prompt hardware repairs.',
      bullets: ['Precision Calibration', 'Component Maintenance', 'On-Site Scale Repairs'],
      icon: <Scale className="w-5 h-5 text-primaryBlue dark:text-primaryBlue-light" />,
      image: '/products/platform_scale.png'
    },
    {
      title: 'CCTV Setup & Care',
      desc: 'Professional cabling, surveillance camera positioning, DVR/NVR configuration, and mobile view integration.',
      bullets: ['CCTV Camera Installation', 'Network Configuration', 'Camera Angle Alignments'],
      icon: <Eye className="w-5 h-5 text-indigo-500" />,
      image: '/products/bullet_camera.png'
    },
    {
      title: 'RO Purification Services',
      desc: 'Filter replacements, membrane cleaning, water TDS checks, and regular domestic/commercial repair services.',
      bullets: ['RO Purifier Installation', 'Clogged Filter Replacements', 'Water Quality & TDS Audits'],
      icon: <Droplets className="w-5 h-5 text-sky-500" />,
      image: '/products/commercial_ro.png'
    },
    {
      title: 'Currency Counter Care',
      desc: 'Fake note detection sensor cleaning, bundle count alignment checks, and quick replacement of counting rollers.',
      bullets: ['Counting Calibration', 'Sensor Dust Cleaning', 'Component Replacements'],
      icon: <Banknote className="w-5 h-5 text-emerald-500" />,
      image: '/products/note_counter.png'
    },
    {
      title: 'Annual Maintenance (AMC)',
      desc: 'Annual service contracts to guarantee zero downtime for weighing scales, commercial ROs, and CCTV networks.',
      bullets: ['Preventive Checkups', 'Zero-Downtime Response', 'Cost-Effective Coverage'],
      icon: <ShieldAlert className="w-5 h-5 text-rose-500" />,
      image: '/products/service_maintenance.png'
    },
    {
      title: 'Technical Consultation',
      desc: 'Get expert advice to plan CCTV positions, choose weighing scale capacities, or calculate commercial RO volumes.',
      bullets: ['System Planning', 'Customized Layout Dials', 'Product Capacity Sizing'],
      icon: <BadgeInfo className="w-5 h-5 text-amber-500" />,
      image: '/products/service_consultation.png'
    },
  ];

  return (
    <section
      id={id}
      className="relative w-full bg-[#FFFFFF] dark:bg-[#121212] text-textLight dark:text-textDark px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 transition-colors duration-300 overflow-hidden border-t border-black/5 dark:border-white/5"
    >
      {/* Background Soft Glow */}
      <div className="absolute bottom-0 right-0 w-[40vw] h-[40vw] rounded-full bg-primaryBlue/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col items-center">
        {/* Section Heading */}
        <div className="mb-16 text-center max-w-2xl">
          <FadeIn delay={0.1} y={30}>
            <span className="text-primaryBlue dark:text-primaryBlue-light font-bold text-xs uppercase tracking-widest mb-3 block">
              Our Services
            </span>
          </FadeIn>
          <FadeIn delay={0.15} y={30}>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight leading-tight mb-4">
              Professional Installation, Service &amp; AMC
            </h2>
          </FadeIn>
          <FadeIn delay={0.2} y={30}>
            <p className="text-sm text-textLight/60 dark:text-textDark/60 font-light leading-relaxed">
              We don&apos;t just sell products; we offer lifetime support. Our expert technicians are ready to calibrate, install, and service all your business equipment in Shikohabad.
            </p>
          </FadeIn>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {serviceList.map((service, idx) => (
            <FadeIn
              key={idx}
              delay={0.1 + idx * 0.1}
              y={30}
              className="group bg-lightBg dark:bg-cardDark p-6 sm:p-7 rounded-[32px] border border-black/5 dark:border-white/5 shadow-sm hover:shadow-lg hover:border-primaryBlue/20 dark:hover:border-primaryBlue-light/20 flex flex-col justify-between text-left transition-all duration-300"
            >
              <div>
                {/* Product Photo header */}
                <div className="w-full h-44 bg-slate-100 dark:bg-zinc-950/60 rounded-2xl overflow-hidden mb-6 border border-black/5 dark:border-white/5 flex items-center justify-center relative">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Floating Icon Badge */}
                  <div className="absolute top-3 right-3 p-2.5 rounded-xl bg-white/95 dark:bg-zinc-900/95 text-textLight dark:text-textDark shadow-sm border border-black/5 dark:border-white/5 flex items-center justify-center">
                    {service.icon}
                  </div>
                </div>
                
                {/* Title & Description */}
                <h3 className="text-base sm:text-lg font-extrabold uppercase tracking-wide mb-3 text-textLight dark:text-textDark group-hover:text-primaryBlue dark:group-hover:text-primaryBlue-light transition-colors duration-200">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-textLight/60 dark:text-textDark/60 font-light leading-relaxed mb-6">
                  {service.desc}
                </p>

                {/* Sub Bullet Lists */}
                <div className="flex flex-col gap-2.5 mb-8">
                  {service.bullets.map((bullet, bidx) => (
                    <div key={bidx} className="flex gap-2 items-center text-xs text-textLight/80 dark:text-textDark/80">
                      <div className="w-1.5 h-1.5 rounded-full bg-primaryBlue dark:bg-primaryBlue-light flex-shrink-0" />
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Link */}
              <button
                onClick={() => onEnquireClick(service.title)}
                className="w-full text-center bg-black/5 hover:bg-primaryBlue dark:bg-white/5 dark:hover:bg-primaryBlue-light text-textLight dark:text-textDark hover:text-white font-bold uppercase tracking-wider text-xs py-3.5 rounded-xl transition-all duration-300 cursor-pointer border border-black/5 dark:border-white/5"
              >
                Request Service
              </button>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
export default ServicesSection;
