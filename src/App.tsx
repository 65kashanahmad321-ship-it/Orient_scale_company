import { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './sections/Navbar';
import HeroSection from './sections/HeroSection';
import MarqueeSection from './sections/MarqueeSection';
import AboutSection from './sections/AboutSection';
import ProductsDirectory from './sections/ProductsDirectory';
import CategorySubPage from './sections/CategorySubPage';
import ServicesSection from './sections/ServicesSection';
import WhyChooseUs from './sections/WhyChooseUs';
import IndustriesServed from './sections/IndustriesServed';
import Testimonials from './sections/Testimonials';
import FAQSection from './sections/FAQSection';
import ContactSection from './sections/ContactSection';
import { InquiryModal } from './components/InquiryModal';
import { FloatingActions } from './components/FloatingActions';
import { Logo } from './components/Logo';
import { Facebook, Instagram, MessageCircle, Phone, Mail, MapPin } from 'lucide-react';

function AppContent() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState('');
  const [page, setPage] = useState<'home' | 'products'>('home');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const handleOpenInquiry = (productName: string) => {
    setSelectedProduct(productName);
    setModalOpen(true);
  };

  const handleNavClick = (sectionId: string) => {
    if (sectionId === 'products') {
      setPage('products');
      setActiveCategory(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (sectionId === 'home') {
      setPage('home');
      setActiveCategory(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (page !== 'home') {
      setPage('home');
      setActiveCategory(null);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      return;
    }

    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-lightBg dark:bg-darkBg text-textLight dark:text-textDark min-h-screen font-sans transition-colors duration-300 selection:bg-primaryBlue/30 overflow-x-clip">
      
      {/* Dynamic Sticky Header Navbar */}
      <Navbar onNavClick={handleNavClick} currentPage={page} />

      {/* Main content wrapper */}
      <main className={`w-full relative ${page === 'products' ? 'pt-24 sm:pt-28' : ''}`}>
        
        {page === 'home' ? (
          <>
            {/* HERO SECTION */}
            <HeroSection
              onExploreClick={() => handleNavClick('products')}
              onContactClick={() => handleNavClick('contact')}
            />
            
            {/* MARQUEE SECTION (Horizontal dynamic imagery) */}
            <MarqueeSection />
            
            {/* ABOUT US SECTION */}
            <AboutSection
              id="about"
              onExploreProducts={() => handleNavClick('products')}
            />
            
            {/* SERVICES SECTION */}
            <ServicesSection
              id="services"
              onEnquireClick={handleOpenInquiry}
            />
            
            {/* WHY CHOOSE US SECTION (With Animated Stats) */}
            <WhyChooseUs id="why-choose-us" />
            
            {/* INDUSTRIES SERVED SECTION */}
            <IndustriesServed />
            
            {/* CUSTOMER TESTIMONIALS SECTION */}
            <Testimonials id="testimonials" />
            
            {/* FAQS SECTION */}
            <FAQSection />
            
            {/* CONTACT US & MAPS SECTION */}
            <ContactSection id="contact" />
          </>
        ) : (
          <div className="w-full relative min-h-[60vh] flex flex-col justify-start">
            {activeCategory === null ? (
              <ProductsDirectory
                onSelectCategory={(catId) => setActiveCategory(catId)}
                onEnquireClick={handleOpenInquiry}
              />
            ) : (
              <CategorySubPage
                categoryId={activeCategory}
                onBack={() => setActiveCategory(null)}
                onEnquireClick={handleOpenInquiry}
              />
            )}
          </div>
        )}

      </main>

      {/* MODERN FOOTER */}
      <footer className="relative bg-[#FFFFFF] dark:bg-cardDark text-textLight dark:text-textDark py-16 px-5 sm:px-8 md:px-10 border-t border-black/5 dark:border-white/5 transition-colors duration-300">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          
          {/* Top Row: Info grids */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
            {/* Branding Column */}
            <div className="flex flex-col items-start gap-4">
              <Logo />
              <p className="text-xs sm:text-sm text-textLight/60 dark:text-textDark/60 font-light leading-relaxed">
                Trusted supplier of premium electronic weighing machines, CCTV camera systems, RO water purifiers, and currency note counting systems in Shikohabad.
              </p>
              <div className="flex gap-3 mt-2">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-full bg-black/5 dark:bg-white/5 hover:bg-primaryBlue hover:text-white transition-all text-textLight/70 dark:text-textDark/70"
                  title="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-full bg-black/5 dark:bg-white/5 hover:bg-primaryBlue hover:text-white transition-all text-textLight/70 dark:text-textDark/70"
                  title="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://wa.me/919837846146"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-full bg-black/5 dark:bg-white/5 hover:bg-primaryBlue hover:text-white transition-all text-textLight/70 dark:text-textDark/70"
                  title="WhatsApp"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Products Column */}
            <div className="flex flex-col items-start">
              <h4 className="text-xs font-bold uppercase tracking-wider text-textLight/40 dark:text-textDark/40 mb-4">
                Products We Deal
              </h4>
              <ul className="flex flex-col gap-2.5 text-xs sm:text-sm font-light text-textLight/70 dark:text-textDark/70">
                <li>Electronic Weighing Scales</li>
                <li>Dome &amp; Bullet CCTV Cameras</li>
                <li>Domestic &amp; Commercial RO Plants</li>
                <li>Fake Note Counting Systems</li>
              </ul>
            </div>

            {/* Quick Links Column */}
            <div className="flex flex-col items-start">
              <h4 className="text-xs font-bold uppercase tracking-wider text-textLight/40 dark:text-textDark/40 mb-4">
                Quick Navigation
              </h4>
              <ul className="flex flex-col gap-2.5 text-xs sm:text-sm font-light text-textLight/70 dark:text-textDark/70">
                <li><button onClick={() => handleNavClick('home')} className="hover:text-primaryBlue dark:hover:text-primaryBlue-light transition-colors">Home</button></li>
                <li><button onClick={() => handleNavClick('about')} className="hover:text-primaryBlue dark:hover:text-primaryBlue-light transition-colors">About Us</button></li>
                <li><button onClick={() => handleNavClick('products')} className="hover:text-primaryBlue dark:hover:text-primaryBlue-light transition-colors">Products</button></li>
                <li><button onClick={() => handleNavClick('services')} className="hover:text-primaryBlue dark:hover:text-primaryBlue-light transition-colors">Services</button></li>
                <li><button onClick={() => handleNavClick('contact')} className="hover:text-primaryBlue dark:hover:text-primaryBlue-light transition-colors">Contact</button></li>
              </ul>
            </div>

            {/* Contacts Column */}
            <div className="flex flex-col items-start gap-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-textLight/40 dark:text-textDark/40 mb-1">
                Contact Office
              </h4>
              <div className="flex gap-2 text-xs sm:text-sm font-light text-textLight/75 dark:text-textDark/75 items-start">
                <MapPin className="w-4 h-4 text-primaryBlue dark:text-primaryBlue-light flex-shrink-0 mt-0.5" />
                <span>1126, Rukanpur, Etah Tiraha, In Front of Munna Band, Shikohabad, UP – 205135</span>
              </div>
              <div className="flex gap-2 text-xs sm:text-sm font-light text-textLight/75 dark:text-textDark/75 items-center">
                <Phone className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>+91 9837846146</span>
              </div>
              <div className="flex gap-2 text-xs sm:text-sm font-light text-textLight/75 dark:text-textDark/75 items-center">
                <Mail className="w-4 h-4 text-indigo-500 flex-shrink-0" />
                <span>orientscalecompany@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Bottom Copyright Row */}
          <div className="border-t border-black/5 dark:border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 w-full">
            <span className="text-xs text-textLight/40 dark:text-textDark/40 text-center sm:text-left">
              Copyright © 2026 Orient Scale Company. All Rights Reserved.
            </span>
            <span className="text-[10px] text-textLight/30 dark:text-textDark/30 uppercase tracking-widest">
              Precision. Security. Purity.
            </span>
          </div>

        </div>
      </footer>

      {/* Shared Reusable Product Inquiry Modal */}
      <InquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        productName={selectedProduct}
      />

      {/* Shared Floating Actions Toolbar (Call, WhatsApp, Scroll-to-Top) */}
      <FloatingActions />

    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
