import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Check, Scale, Eye, Droplets, Banknote, Sparkles, MessageSquare, X, PhoneCall, Info } from 'lucide-react';

interface ProductItem {
  name: string;
  desc: string;
  image: string;
  specs: string[];
}

interface CategorySubPageProps {
  categoryId: string;
  onBack: () => void;
  onEnquireClick: (productName: string) => void;
}

const PRODUCTS_DATA = {
  weighing: {
    title: 'Electronic Weighing Machines',
    icon: <Scale className="w-10 h-10 text-primaryBlue dark:text-primaryBlue-light" />,
    desc: 'Orient Scale Company offers high-precision, government-certified weighing systems built to withstand demanding industrial and retail environments.',
    features: [
      'High Accuracy Sensors for exact measurement',
      'Heavy-duty platform structures built to last',
      'Clear dual-sided LED/LCD weight indicators',
      'Government verified, approved & stamped'
    ],
    items: [
      {
        name: 'Table Top Weighing Machines',
        desc: 'Compact scales perfect for retail shops, grocery stores, and general merchants.',
        image: '/products/tabletop_scale.png',
        specs: ['Capacity: 30 kg', 'Accuracy: 1 g / 2 g', 'Platter Size: 250 x 300 mm', 'Battery: 6V Rechargeable Lead-Acid']
      },
      {
        name: 'Platform Scales',
        desc: 'Heavy-duty floor scales designed for warehouses, grain markets, and bulk packaging.',
        image: '/products/platform_scale.png',
        specs: ['Capacity: 100 kg to 500 kg', 'Accuracy: 10 g / 20 g / 50 g', 'Platter Size: 400 x 500 mm / 600 x 600 mm', 'Display: Red LED High Brightness indicator']
      },
      {
        name: 'Industrial Weighing Scales',
        desc: 'High-capacity, robust weighing scales for factories and metal industries.',
        image: '/products/platform_scale.png',
        specs: ['Capacity: 1 Ton to 5 Ton', 'Accuracy: 100 g / 200 g / 500 g', 'Structure: Heavy structural steel channel', 'Load Cells: 4 high-shear IP67 load cells']
      },
      {
        name: 'Retail Shop Weighing Machines',
        desc: 'Highly accurate, dual-display scales optimized for billing and retail stores.',
        image: '/products/tabletop_scale.png',
        specs: ['Capacity: 30 kg', 'Accuracy: 2 g', 'Dual Display: Front & pole indicator for customer view', 'Features: Inbuilt billing & pricing computation']
      },
      {
        name: 'Digital Weight Indicators',
        desc: 'Replacement digital indicators and systems for platform and weighing scales.',
        image: '/products/tabletop_scale.png',
        specs: ['Model: OS-IND-12', 'Accuracy Class: Class III', 'Housing: ABS Plastic or Stainless Steel IP67', 'Interface: RS232 communication port']
      }
    ]
  },
  cctv: {
    title: 'CCTV Surveillance Systems',
    icon: <Eye className="w-10 h-10 text-indigo-500" />,
    desc: 'Protect your premises with our premium surveillance camera networks, offering continuous backup and instant remote view capabilities.',
    features: [
      'HD Video Recording for crystal clear playback',
      'Advanced Infrared & Smart Full Color Night Vision',
      'Live mobile surveillance access anytime, anywhere',
      'Smart Motion Alerts & AI human shape detection'
    ],
    items: [
      {
        name: 'Dome Cameras',
        desc: 'Sleek, indoor security cameras suitable for shops, offices, and home ceilings.',
        image: '/products/dome_camera.png',
        specs: ['Resolution: 4 Megapixel HD', 'Lens: 2.8mm / 3.6mm fixed lens', 'Night Vision: Smart IR range up to 20m', 'Features: High-speed panoramic rotation']
      },
      {
        name: 'Bullet Cameras',
        desc: 'Weatherproof outdoor surveillance cameras with long-range night vision.',
        image: '/products/bullet_camera.png',
        specs: ['Resolution: 5 Megapixel HD', 'Lens: 4mm / 6mm long range lens', 'Weatherproof: IP67 dust & water resistant', 'Night Vision: Full color night vision up to 30m']
      },
      {
        name: 'IP Cameras',
        desc: 'High-resolution digital network cameras with clear video recording.',
        image: '/products/dome_camera.png',
        specs: ['Resolution: 4K Ultra HD', 'Cabling: Power-over-Ethernet (PoE) single wire', 'Storage: Supports up to 256GB MicroSD card', 'Features: Smart human detection alerts']
      },
      {
        name: 'WiFi Cameras',
        desc: 'Plug-and-play wireless cameras with 360-degree rotation and mobile control.',
        image: '/products/dome_camera.png',
        specs: ['Resolution: 2 Megapixel 1080p', 'PTZ: 355° pan & 90° tilt remote rotation', 'Audio: Two-way intercom talkback', 'Setup: Plug & Play wireless pairing via App']
      },
      {
        name: 'DVR & NVR Systems',
        desc: 'Multi-channel recording servers supporting continuous local video backup.',
        image: '/products/bullet_camera.png',
        specs: ['Channels: 4 / 8 / 16 channel inputs', 'Resolution: Supports 4K camera streams', 'Storage: 1 SATA port, supports up to 8TB HDD', 'Backup: Automated local and remote backup cloud']
      }
    ]
  },
  ro: {
    title: 'RO Water Purifiers',
    icon: <Droplets className="w-10 h-10 text-sky-500" />,
    desc: 'Pure, safe, and healthy drinking water with multi-stage filtration solutions customized for residential and high-volume commercial needs.',
    features: [
      'Multi-stage RO + UV + UF purification standards',
      'Active Mineralizer & TDS level controller',
      'Heavy-duty copper-wound booster pumps',
      'On-demand installation & regular filter maintenance'
    ],
    items: [
      {
        name: 'Domestic RO Systems',
        desc: 'Premium multi-stage drinking water systems for residential kitchens.',
        image: '/products/domestic_ro.png',
        specs: ['Filtration: RO + UV + UF multi-stage', 'Storage Tank: 10 Liters capacity', 'Purifying Speed: 15 Liters per hour', 'Design: Wall mounted ABS food-grade cabinet']
      },
      {
        name: 'Commercial RO Plants',
        desc: 'High-capacity purification units for schools, offices, factories, and hospitals.',
        image: '/products/commercial_ro.png',
        specs: ['Capacity: 50 LPH / 100 LPH / 250 LPH', 'Pump: Dual high-pressure booster pumps', 'Frame: Rust-proof Stainless Steel 304 frame', 'Filters: Heavy sand, carbon, and jumbo pre-filters']
      },
      {
        name: 'Under Sink RO',
        desc: 'Sleek, hidden water filters that sit under kitchen cabinets.',
        image: '/products/domestic_ro.png',
        specs: ['Filtration: RO+UV active mineral technology', 'Tank: 8 Liters pressurized storage tank', 'Design: Hidden under-cabinet compact design', 'Faucet: Premium metal goose-neck drinking faucet']
      },
      {
        name: 'Wall Mounted RO',
        desc: 'Compact, wall-mounted purifiers with visible storage tanks.',
        image: '/products/domestic_ro.png',
        specs: ['Filtration: 7-stage active copper filtration', 'Storage Tank: 12 Liters clear view tank', 'Features: Inbuilt UV disinfectant LED in tank', 'Maintenance: Self-cleaning automated flush flush']
      }
    ]
  },
  counting: {
    title: 'Note Counting Machines',
    icon: <Banknote className="w-10 h-10 text-emerald-500" />,
    desc: 'Accelerate retail and administrative cash handling with error-free bundle counters featuring state-of-the-art counterfeit currency sensors.',
    features: [
      'Ultra fast counting speed (1000+ notes per min)',
      'Ultraviolet (UV) & Magnetic (MG) sensor detection',
      'Auto-start, stop, and batch grouping functions',
      'Integrated LED side displays for customer view'
    ],
    items: [
      {
        name: 'Currency Counting Machines',
        desc: 'Fast, automatic cash counting machines optimized for retail cash counters.',
        image: '/products/note_counter.png',
        specs: ['Counting Speed: 1000 notes per minute', 'Capacity: Hopper holds 200 notes', 'Display: Multi-directional swivel LED display', 'Features: Automated start, stop, and batch options']
      },
      {
        name: 'Fake Note Detection Machines',
        desc: 'Advanced ultraviolet (UV) and magnetic (MG) currency verification sensors.',
        image: '/products/fake_note_detector.png',
        specs: ['Sensors: Ultraviolet (UV) & Magnetic (MG) sensors', 'Detection: Fake note, half-note, and double-note', 'Alarm: Beeps and flashes red on suspicious bills', 'Compatibility: Optimised for new Indian currency']
      },
      {
        name: 'Bank Grade Counting Systems',
        desc: 'Heavy-duty note bundle counters designed for banking and financial centers.',
        image: '/products/note_counter.png',
        specs: ['Design: Vacuum spindle note bundler scale', 'Counting Speed: 100 notes in 4 seconds', 'Capacity: Full currency bundles (loose/strapped)', 'Housing: Industrial steel floor-standing trolley']
      }
    ]
  }
};

export const CategorySubPage: React.FC<CategorySubPageProps> = ({
  categoryId,
  onBack,
  onEnquireClick
}) => {
  const [selectedProductForView, setSelectedProductForView] = useState<ProductItem | null>(null);
  const category = PRODUCTS_DATA[categoryId as keyof typeof PRODUCTS_DATA];

  if (!category) {
    return (
      <div className="py-20 text-center text-textLight dark:text-textDark">
        <p>Category not found.</p>
        <button onClick={onBack} className="text-primaryBlue mt-4 underline">Go Back</button>
      </div>
    );
  }

  return (
    <div className="w-full py-16 sm:py-24 px-5 sm:px-8 md:px-10">
      
      {/* Background Soft Glow */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[55vw] h-[55vw] rounded-full bg-primaryBlue/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col items-start">
        
        {/* Navigation Breadcrumb / Back Button */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-textLight/60 dark:text-textDark/60 hover:text-primaryBlue dark:hover:text-primaryBlue-light transition-colors mb-10 cursor-pointer group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Catalogue
        </button>

        {/* Dynamic Visual Section Header */}
        <div className="w-full flex flex-col lg:flex-row gap-10 items-stretch mb-12">
          
          {/* Main Title Block */}
          <div className="flex-1 bg-white dark:bg-zinc-900/60 p-8 sm:p-10 rounded-[32px] border border-black/5 dark:border-white/5 shadow-sm flex flex-col justify-between text-left">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3.5 rounded-2xl bg-black/[0.03] dark:bg-white/5 border border-black/5 dark:border-white/5 shadow-sm">
                  {category.icon}
                </div>
                <span className="text-[10px] uppercase font-black tracking-widest text-primaryBlue dark:text-primaryBlue-light">
                  Premium Range
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase text-textLight dark:text-textDark mb-4 leading-tight">
                {category.title}
              </h1>
              <p className="text-xs sm:text-sm md:text-base text-textLight/70 dark:text-textDark/70 font-light leading-relaxed">
                {category.desc}
              </p>
            </div>
            
            <div className="mt-8 pt-6 border-t border-black/5 dark:border-white/5 flex flex-wrap gap-4 items-center justify-between">
              <span className="text-xs font-light text-textLight/40 dark:text-textDark/40 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                Original Brand Warranty Included
              </span>
            </div>
          </div>

          {/* Highlights summary box */}
          <div className="w-full lg:w-5/12 bg-gradient-to-br from-primaryBlue/10 to-indigo-500/10 dark:from-primaryBlue/5 dark:to-indigo-500/5 backdrop-blur-md p-8 sm:p-10 rounded-[32px] border border-primaryBlue/15 dark:border-white/10 shadow-md text-left flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-primaryBlue dark:text-primaryBlue-light mb-6">
                Standard Category Highlights
              </h3>
              <div className="flex flex-col gap-4">
                {category.features.map((feat, fidx) => (
                  <div key={fidx} className="flex gap-3 items-start text-xs sm:text-sm">
                    <div className="mt-0.5 p-0.5 rounded-full bg-primaryBlue text-white dark:bg-primaryBlue-light dark:text-black flex-shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="font-semibold text-textLight/80 dark:text-textDark/80 leading-relaxed">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 border-t border-black/5 dark:border-white/5 pt-6">
              <button
                onClick={() => onEnquireClick(category.title)}
                className="w-full bg-primaryBlue hover:bg-primaryBlue-light text-white font-bold uppercase tracking-wider text-xs py-3.5 rounded-xl transition-all cursor-pointer shadow-md hover:shadow-lg flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                Enquire Category Package
              </button>
            </div>
          </div>

        </div>

        {/* Section Heading for specific Models */}
        <div className="mb-6 text-left">
          <h2 className="text-lg font-bold uppercase tracking-widest text-textLight/50 dark:text-textDark/50">
            Available Models &amp; Configurations
          </h2>
        </div>

        {/* Detailed Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {category.items.map((prod, pidx) => (
            <div
              key={pidx}
              className="group bg-white dark:bg-zinc-900/40 hover:bg-white dark:hover:bg-zinc-900/80 p-6 sm:p-8 rounded-[28px] border border-black/5 dark:border-white/5 hover:border-primaryBlue/20 dark:hover:border-primaryBlue-light/20 shadow-sm hover:shadow-lg flex flex-col justify-between text-left transition-all duration-300 relative overflow-hidden"
            >
              <div>
                {/* Decorative scale hover line */}
                <div className="absolute top-0 left-0 w-0 h-1 bg-primaryBlue dark:bg-primaryBlue-light group-hover:w-full transition-all duration-300" />

                {/* Product Thumbnail (Click triggers detailed view) */}
                <div
                  onClick={() => setSelectedProductForView(prod)}
                  className="w-full h-48 bg-slate-50 dark:bg-zinc-950/60 rounded-2xl overflow-hidden mb-5 border border-black/5 dark:border-white/5 flex items-center justify-center cursor-pointer relative"
                >
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Visual Hover Overlay */}
                  <div className="absolute inset-0 bg-primaryBlue/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="bg-white/90 dark:bg-zinc-900/90 text-textLight dark:text-textDark font-bold uppercase tracking-wider text-xs px-4 py-2 rounded-xl shadow-md flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      <Info className="w-3.5 h-3.5 text-primaryBlue" />
                      Quick View
                    </div>
                  </div>
                </div>

                <span className="text-[10px] uppercase font-bold tracking-widest text-textLight/30 dark:text-textDark/30 mb-2 block">
                  Model OS-{pidx + 101}
                </span>

                <h3 className="font-extrabold uppercase tracking-wide text-sm sm:text-base mb-3 text-textLight dark:text-textDark group-hover:text-primaryBlue dark:group-hover:text-primaryBlue-light transition-colors duration-200">
                  {prod.name}
                </h3>
                <p className="text-xs sm:text-sm text-textLight/60 dark:text-textDark/60 font-light leading-relaxed mb-6">
                  {prod.desc}
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  onClick={() => setSelectedProductForView(prod)}
                  className="w-full bg-black/[0.03] dark:bg-white/5 hover:bg-black/[0.08] dark:hover:bg-white/10 text-textLight dark:text-textDark font-bold uppercase tracking-wider text-[10px] sm:text-xs py-3 rounded-xl transition-all duration-300 cursor-pointer text-center border border-black/5 dark:border-white/5 flex items-center justify-center gap-1.5"
                >
                  <Info className="w-3.5 h-3.5 text-primaryBlue dark:text-primaryBlue-light" />
                  View Details
                </button>
                <button
                  onClick={() => onEnquireClick(prod.name)}
                  className="w-full bg-primaryBlue hover:bg-primaryBlue-light text-white font-bold uppercase tracking-wider text-[10px] sm:text-xs py-3 rounded-xl transition-all duration-300 cursor-pointer text-center shadow-sm"
                >
                  Enquire Price
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* DETAILED PRODUCT POPUP MODAL */}
      <AnimatePresence>
        {selectedProductForView && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProductForView(null)}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            />

            {/* Modal Body Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: 'spring', duration: 0.4 }}
              className="relative w-full max-w-4xl bg-white dark:bg-zinc-900 rounded-[32px] overflow-hidden border border-black/10 dark:border-white/10 shadow-2xl flex flex-col md:flex-row text-left"
            >
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedProductForView(null)}
                className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-black/5 hover:bg-black/10 dark:bg-white/5 dark:hover:bg-white/10 text-textLight dark:text-textDark hover:scale-105 transition-all cursor-pointer border border-black/5 dark:border-white/5"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left Side: Product Image Visual */}
              <div className="w-full md:w-1/2 bg-slate-50 dark:bg-zinc-950 flex items-center justify-center p-6 relative group overflow-hidden">
                <img
                  src={selectedProductForView.image}
                  alt={selectedProductForView.name}
                  className="max-h-[300px] md:max-h-[450px] w-full object-contain group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Visual spec accent line */}
                <div className="absolute bottom-4 left-6 flex items-center gap-2">
                  <span className="bg-primaryBlue text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-sm">
                    Verified Quality
                  </span>
                </div>
              </div>

              {/* Right Side: Product Details & specs */}
              <div className="w-full md:w-1/2 p-8 sm:p-10 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-primaryBlue dark:text-primaryBlue-light mb-2 block">
                    Product Specification Sheet
                  </span>
                  
                  <h2 className="text-xl sm:text-2xl font-black uppercase text-textLight dark:text-textDark tracking-tight mb-4 pr-8">
                    {selectedProductForView.name}
                  </h2>
                  
                  <p className="text-xs sm:text-sm text-textLight/60 dark:text-textDark/60 font-light leading-relaxed mb-6 border-b border-black/5 dark:border-white/5 pb-4">
                    {selectedProductForView.desc}
                  </p>

                  {/* Technical Specifications checklist */}
                  <div className="flex flex-col gap-3.5 mb-8">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-textLight/80 dark:text-textDark/80">
                      Technical Parameters
                    </h4>
                    {selectedProductForView.specs.map((spec, sidx) => (
                      <div key={sidx} className="flex gap-2.5 items-center text-xs text-textLight/80 dark:text-textDark/80 font-medium">
                        <div className="p-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Call to Actions inside popup */}
                <div className="flex flex-col sm:flex-row gap-3 border-t border-black/5 dark:border-white/5 pt-6 w-full">
                  <button
                    onClick={() => {
                      onEnquireClick(selectedProductForView.name);
                      setSelectedProductForView(null);
                    }}
                    className="flex-1 bg-primaryBlue hover:bg-primaryBlue-light text-white font-bold uppercase tracking-wider text-xs py-4 rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Enquire price
                  </button>
                  <a
                    href="tel:+919837846146"
                    className="flex-1 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-textLight dark:text-textDark font-bold uppercase tracking-wider text-xs py-4 rounded-xl transition-all border border-black/5 dark:border-white/5 flex items-center justify-center gap-2"
                  >
                    <PhoneCall className="w-4 h-4 text-emerald-500" />
                    Call Sales
                  </a>
                </div>

              </div>

            </motion.div>

          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
export default CategorySubPage;
