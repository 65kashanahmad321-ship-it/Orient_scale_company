import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle, CheckCircle2 } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';

interface ContactSectionProps {
  id?: string;
}

const PRODUCT_CATEGORIES = [
  'Electronic Weighing Machines',
  'CCTV Surveillance Systems',
  'RO Water Purifiers',
  'Note Counting Machines',
  'Other Services'
];

export const ContactSection: React.FC<ContactSectionProps> = ({ id = 'contact' }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    product: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert("Please fill in Name and Phone Number");
      return;
    }
    setLoading(true);

    const messageText = `Hello Orient Scale Company,\n\nI would like to request a quote. Here are my details:\n\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Product of Interest:* ${formData.product || 'General Inquiry'}\n*Message:* ${formData.message || 'No additional details provided.'}\n\nPlease get back to me. Thank you!`;
    const whatsappUrl = `https://wa.me/919837846146?text=${encodeURIComponent(messageText)}`;
    
    window.open(whatsappUrl, '_blank');

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', phone: '', product: '', message: '' });
      setTimeout(() => setSubmitted(false), 3000);
    }, 800);
  };

  return (
    <section
      id={id}
      className="relative w-full bg-lightBg dark:bg-darkBg text-textLight dark:text-textDark px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 transition-colors duration-300 overflow-hidden border-t border-black/5 dark:border-white/5"
    >
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 sm:gap-16 items-stretch w-full relative">
        
        {/* Left Column: Corporate Information & Maps */}
        <div className="w-full lg:w-1/2 flex flex-col text-left justify-between">
          <div>
            <FadeIn delay={0.1} y={30}>
              <span className="text-primaryBlue dark:text-primaryBlue-light font-bold text-xs uppercase tracking-widest mb-3 block">
                Contact Details
              </span>
            </FadeIn>
            <FadeIn delay={0.15} y={30}>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight leading-tight mb-6">
                Connect With Us Today
              </h2>
            </FadeIn>

            {/* Direct Information Icons */}
            <div className="flex flex-col gap-5 sm:gap-6 mb-8">
              <FadeIn delay={0.2} y={20}>
                <div className="flex gap-4 items-start">
                  <div className="p-3 rounded-2xl bg-black/[0.03] dark:bg-white/[0.03] border border-black/5 dark:border-white/5 text-primaryBlue dark:text-primaryBlue-light flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-textLight/40 dark:text-textDark/40">Office Address</h4>
                    <p className="text-sm sm:text-base font-medium mt-1 leading-relaxed">
                      1126, Rukanpur, Etah Tiraha, In Front of Munna Band, Shikohabad, Firozabad, Uttar Pradesh – 205135
                    </p>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.25} y={20}>
                <div className="flex gap-4 items-start">
                  <div className="p-3 rounded-2xl bg-black/[0.03] dark:bg-white/[0.03] border border-black/5 dark:border-white/5 text-emerald-500 flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-textLight/40 dark:text-textDark/40">Phone Number</h4>
                    <p className="text-sm sm:text-base font-medium mt-1">
                      +91 9837846146
                    </p>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.3} y={20}>
                <div className="flex gap-4 items-start">
                  <div className="p-3 rounded-2xl bg-black/[0.03] dark:bg-white/[0.03] border border-black/5 dark:border-white/5 text-indigo-500 flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-textLight/40 dark:text-textDark/40">Email Address</h4>
                    <p className="text-sm sm:text-base font-medium mt-1">
                      orientscalecompany@gmail.com
                    </p>
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Quick Action Dial Buttons */}
            <FadeIn delay={0.35} y={20}>
              <div className="flex flex-wrap gap-3 mb-8">
                <a
                  href="tel:+919837846146"
                  className="bg-primaryBlue hover:bg-primaryBlue-light text-white font-bold uppercase tracking-wider text-xs px-5 py-3 rounded-xl hover:shadow-lg transition-all flex items-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  Call Now
                </a>
                <a
                  href="https://wa.me/919837846146"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold uppercase tracking-wider text-xs px-5 py-3 rounded-xl hover:shadow-lg transition-all flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
                <a
                  href="mailto:orientscalecompany@gmail.com"
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold uppercase tracking-wider text-xs px-5 py-3 rounded-xl hover:shadow-lg transition-all flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  Email Us
                </a>
              </div>
            </FadeIn>
          </div>

          {/* Interactive Google Map Embed */}
          <FadeIn delay={0.4} y={30} className="w-full flex-grow mt-4 min-h-[220px] rounded-3xl overflow-hidden shadow-md border border-black/5 dark:border-white/5 relative">
            <iframe
              title="Orient Scale Company Google Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3553.4862537684074!2d78.58079637617637!3d27.108427976532292!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39743c3efbf2d8e3%3A0x6d9f69b83b194f4c!2sShikohabad%2C%20Uttar%20Pradesh%20205135!5e0!3m2!1sen!2sin!4v1717250495814!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0"
            />
          </FadeIn>
        </div>

        {/* Right Column: Inquiry Form Card */}
        <div className="w-full lg:w-1/2 flex items-stretch">
          <FadeIn delay={0.25} y={40} className="w-full h-full">
            <div className="bg-[#FFFFFF] dark:bg-cardDark p-8 sm:p-10 rounded-3xl border border-black/5 dark:border-white/5 shadow-md flex flex-col justify-between w-full h-full text-left transition-colors duration-300">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-20 text-center flex-grow">
                  <CheckCircle2 className="w-16 h-16 text-green-500 mb-4 animate-bounce" />
                  <h3 className="text-2xl font-bold text-textLight dark:text-textDark mb-2">
                    Inquiry Sent!
                  </h3>
                  <p className="text-textLight/70 dark:text-textDark/70 text-sm max-w-xs">
                    We have received your details. Our representative will contact you soon.
                  </p>
                </div>
              ) : (
                <div>
                  <h3 className="text-xl sm:text-2xl font-black uppercase text-textLight dark:text-textDark mb-2">
                    Get a Free Quote
                  </h3>
                  <p className="text-xs sm:text-sm text-textLight/60 dark:text-textDark/60 font-light mb-8 leading-relaxed">
                    Leave your contact details and message below. Our sales team will get back to you with custom prices.
                  </p>

                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    {/* Name */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-textLight/80 dark:text-textDark/80">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        className="w-full bg-lightBg/50 dark:bg-black/20 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-textLight dark:text-textDark focus:border-primaryBlue dark:focus:border-primaryBlue-light focus:outline-none transition-colors"
                      />
                    </div>

                    {/* Phone */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-textLight/80 dark:text-textDark/80">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Enter your 10-digit number"
                        className="w-full bg-lightBg/50 dark:bg-black/20 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-textLight dark:text-textDark focus:border-primaryBlue dark:focus:border-primaryBlue-light focus:outline-none transition-colors"
                      />
                    </div>

                    {/* Product interest dropdown */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-textLight/80 dark:text-textDark/80">
                        Product Interest
                      </label>
                      <select
                        name="product"
                        value={formData.product}
                        onChange={handleChange}
                        className="w-full bg-lightBg/50 dark:bg-black/20 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-textLight dark:text-textDark focus:border-primaryBlue dark:focus:border-primaryBlue-light focus:outline-none transition-colors"
                      >
                        <option value="" className="text-black dark:text-white bg-white dark:bg-[#161616]">
                          -- Select Category --
                        </option>
                        {PRODUCT_CATEGORIES.map(cat => (
                          <option
                            key={cat}
                            value={cat}
                            className="text-black dark:text-white bg-white dark:bg-[#161616]"
                          >
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-textLight/80 dark:text-textDark/80">
                        Detailed Message
                      </label>
                      <textarea
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Write down any questions or product quantities..."
                        className="w-full bg-lightBg/50 dark:bg-black/20 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-textLight dark:text-textDark focus:border-primaryBlue dark:focus:border-primaryBlue-light focus:outline-none transition-colors resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-primaryBlue hover:bg-primaryBlue-light text-white font-bold uppercase tracking-wider text-xs py-4 rounded-xl flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-primaryBlue/20 transition-all cursor-pointer mt-2"
                    >
                      {loading ? (
                        <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Send Inquiry
                        </>
                      )}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </FadeIn>
        </div>

      </div>
    </section>
  );
};
export default ContactSection;
