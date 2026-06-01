import React from 'react';
import { Star, Quote } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';

interface TestimonialItem {
  name: string;
  role: string;
  location: string;
  quote: string;
  rating: number;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Ramesh Kumar',
    role: 'General Store Owner',
    location: 'Shikohabad',
    quote: 'Excellent weighing machine quality and service. The calibration is extremely accurate and they offered instant on-site training for my store staff.',
    rating: 5
  },
  {
    name: 'Manoj Singh',
    role: 'Managing Director, MS Textiles',
    location: 'Firozabad',
    quote: 'Professional CCTV installation with great support. They handled all structural wiring cleanly and integrated the live video feed on my mobile phone.',
    rating: 5
  },
  {
    name: 'Dr. Vivek Sharma',
    role: 'Director, Sharma Clinic',
    location: 'Shikohabad',
    quote: 'Best RO purifier solutions in the area. The TDS levels are constantly checked, and their annual maintenance contract keeps the filters running smoothly.',
    rating: 5
  },
  {
    name: 'Suresh Chandra',
    role: 'Cash Supervisor, Regional Cooperative Bank',
    location: 'Shikohabad',
    quote: 'Reliable note counting products and reasonable pricing. Their fake note detection has saved us multiple times. Very recommended.',
    rating: 5
  }
];

interface TestimonialsProps {
  id?: string;
}

export const Testimonials: React.FC<TestimonialsProps> = ({ id = 'testimonials' }) => {
  return (
    <section
      id={id}
      className="relative w-full bg-lightBg dark:bg-darkBg text-textLight dark:text-textDark px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 transition-colors duration-300 overflow-hidden"
    >
      {/* Background Soft Glow */}
      <div className="absolute top-0 right-1/4 w-[35vw] h-[35vw] bg-indigo-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col items-center">
        {/* Section Heading */}
        <div className="mb-16 text-center max-w-2xl">
          <FadeIn delay={0.1} y={30}>
            <span className="text-primaryBlue dark:text-primaryBlue-light font-bold text-xs uppercase tracking-widest mb-3 block">
              Client Feedback
            </span>
          </FadeIn>
          <FadeIn delay={0.15} y={30}>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight leading-tight mb-4">
              What Our Customers Say
            </h2>
          </FadeIn>
          <FadeIn delay={0.2} y={30}>
            <p className="text-sm text-textLight/60 dark:text-textDark/60 font-light leading-relaxed">
              We take pride in our service. Check out some verified reviews from retail shop owners, factory managers, and residential clients in our region.
            </p>
          </FadeIn>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          {TESTIMONIALS.map((test, idx) => (
            <FadeIn
              key={idx}
              delay={0.1 + idx * 0.1}
              y={30}
              className="bg-[#FFFFFF] dark:bg-cardDark p-6 sm:p-8 rounded-3xl border border-black/5 dark:border-white/5 shadow-sm hover:shadow-lg transition-all duration-300 relative flex flex-col justify-between text-left"
            >
              {/* Quote Icon */}
              <Quote className="absolute right-6 top-6 w-8 h-8 text-primaryBlue/10 dark:text-primaryBlue-light/10" />

              <div>
                {/* Stars Rating */}
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: test.rating }).map((_, sidx) => (
                    <Star key={sidx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="text-sm sm:text-base text-textLight/70 dark:text-textDark/70 font-light leading-relaxed italic mb-8">
                  &ldquo;{test.quote}&rdquo;
                </p>
              </div>

              {/* Author Info */}
              <div className="border-t border-black/5 dark:border-white/5 pt-4 flex justify-between items-center w-full">
                <div className="text-left">
                  <h4 className="font-extrabold uppercase tracking-wide text-xs sm:text-sm text-textLight dark:text-textDark">
                    {test.name}
                  </h4>
                  <span className="text-[10px] sm:text-xs text-textLight/50 dark:text-textDark/50 mt-0.5 block">
                    {test.role}
                  </span>
                </div>
                <span className="text-[10px] sm:text-xs font-bold bg-primaryBlue/5 dark:bg-primaryBlue-light/5 text-primaryBlue dark:text-primaryBlue-light px-3 py-1 rounded-full border border-primaryBlue/10 dark:border-primaryBlue-light/10">
                  {test.location}
                </span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Testimonials;
