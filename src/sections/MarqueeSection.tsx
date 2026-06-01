import React, { useRef, useEffect } from 'react';

const PRODUCTS = [
  { name: 'Table Top Weighing Machine', image: '/products/tabletop_scale.png', category: 'Weighing Scales' },
  { name: 'Dome Security Camera', image: '/products/dome_camera.png', category: 'CCTV Security' },
  { name: 'Domestic RO Purifier', image: '/products/domestic_ro.png', category: 'RO Water Purifiers' },
  { name: 'Currency Note Counter', image: '/products/note_counter.png', category: 'Note Counters' },
  { name: 'Industrial Platform Scale', image: '/products/platform_scale.png', category: 'Weighing Scales' },
  { name: 'Bullet Security Camera', image: '/products/bullet_camera.png', category: 'CCTV Security' },
  { name: 'Commercial RO Water Plant', image: '/products/commercial_ro.png', category: 'RO Water Purifiers' },
  { name: 'Fake Note Detector Machine', image: '/products/fake_note_detector.png', category: 'Note Counters' }
];

export const MarqueeSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  // Triple products for seamless looping
  const row1Items = [...PRODUCTS, ...PRODUCTS, ...PRODUCTS];
  const row2Items = [...PRODUCTS.reverse(), ...PRODUCTS.reverse()];

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current || !row1Ref.current || !row2Ref.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;

      // Scroll offset formula for scroll-linked movement
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.35;

      // Row 1 moves RIGHT
      const row1X = offset - 300;
      // Row 2 moves LEFT
      const row2X = -(offset - 300);

      // Base shift to center tripled cards on screen load
      const baseShift = -2200;

      row1Ref.current.style.transform = `translate3d(${baseShift + row1X}px, 0px, 0px)`;
      row2Ref.current.style.transform = `translate3d(${baseShift + row2X}px, 0px, 0px)`;
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-lightBg dark:bg-darkBg text-textLight dark:text-textDark pt-16 sm:pt-20 md:pt-28 pb-10 overflow-hidden transition-colors duration-300"
    >
      <div className="relative flex flex-col gap-4 w-full">
        {/* Row 1: moves RIGHT */}
        <div
          ref={row1Ref}
          className="flex gap-4 will-change-transform"
          style={{ willChange: 'transform' }}
        >
          {row1Items.map((item, idx) => (
            <div
              key={`r1-${idx}`}
              className="relative w-[300px] sm:w-[380px] h-[190px] sm:h-[240px] rounded-3xl overflow-hidden border border-black/5 dark:border-white/5 bg-[#FFFFFF] dark:bg-cardDark shadow-sm flex-shrink-0 flex items-center justify-center p-6 sm:p-8 group hover:shadow-md transition-shadow duration-300"
            >
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
              />
              {/* Glassmorphic Description Banner */}
              <div className="absolute bottom-3 left-3 right-3 bg-black/60 dark:bg-zinc-950/70 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/10 text-left">
                <span className="block text-[8px] uppercase font-bold tracking-widest text-primaryBlue dark:text-primaryBlue-light">
                  {item.category}
                </span>
                <span className="block text-[10px] sm:text-xs font-black uppercase text-white tracking-wide mt-0.5">
                  {item.name}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Row 2: moves LEFT */}
        <div
          ref={row2Ref}
          className="flex gap-4 will-change-transform"
          style={{ willChange: 'transform' }}
        >
          {row2Items.map((item, idx) => (
            <div
              key={`r2-${idx}`}
              className="relative w-[300px] sm:w-[380px] h-[190px] sm:h-[240px] rounded-3xl overflow-hidden border border-black/5 dark:border-white/5 bg-[#FFFFFF] dark:bg-cardDark shadow-sm flex-shrink-0 flex items-center justify-center p-6 sm:p-8 group hover:shadow-md transition-shadow duration-300"
            >
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
              />
              {/* Glassmorphic Description Banner */}
              <div className="absolute bottom-3 left-3 right-3 bg-black/60 dark:bg-zinc-950/70 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/10 text-left">
                <span className="block text-[8px] uppercase font-bold tracking-widest text-primaryBlue dark:text-primaryBlue-light">
                  {item.category}
                </span>
                <span className="block text-[10px] sm:text-xs font-black uppercase text-white tracking-wide mt-0.5">
                  {item.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default MarqueeSection;
