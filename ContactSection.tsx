import React, { useState } from 'react';
import { Phone, MessageCircle, Send, Check, ChevronDown, X } from 'lucide-react';

const BUSINESS_TYPES = [
  "Restaurant / Cafe",
  "Brand / Company",
  "Personal Brand",
  "E-commerce Store",
  "Other"
];

const SERVICES = [
  "Web Design",
  "Visual Identity",
  "Video Production",
  "Photography",
  "Paid Ads",
  "Creative Ideas"
];

const ContactSection: React.FC = () => {
  const [businessType, setBusinessType] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [description, setDescription] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);

  const toggleService = (service: string) => {
    setSelectedServices(prev => 
      prev.includes(service) ? prev.filter(s => s !== service) : [...prev, service]
    );
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappNumber = "201144117410";
    const servicesText = selectedServices.length > 0 ? selectedServices.join(", ") : "Not specified";
    
    const message = `Hello RawVision team,\nI am interested in your services.\n\nBusiness Type: ${businessType || "Not specified"}\nRequired Services: ${servicesText}\n\n${description ? `Project Description: ${description}\n\n` : ""}I'd like to discuss the details with you.`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
  };

  return (
    <section id="contact" className="relative py-32 overflow-hidden bg-[#02040a] border-t border-white/5">
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Brand Message */}
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-7xl font-black mb-8 tracking-tighter uppercase italic">
              Make Your <span className="gradient-text">Mark</span>
            </h2>
            <div className="h-1 w-24 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto mb-10 rounded-full" />
            <p className="text-slate-400 text-lg md:text-2xl leading-relaxed max-w-2xl mx-auto font-light">
              Crafting premium digital experiences since inception. <br className="hidden md:block" />
              Blending cinematic art with modern technology to elevate your brand presence.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
            {/* CTA Side */}
            <div className={`lg:col-span-5 flex flex-col gap-12 ${isFormOpen ? 'hidden lg:flex' : ''}`}>
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-white tracking-tight">Ready to elevate your brand?</h3>
                <p className="text-slate-400 text-lg leading-relaxed">
                  Join our list of partners and let's create something extraordinary together.
                </p>
              </div>

              {!isFormOpen && (
                <button 
                  onClick={() => setIsFormOpen(true)}
                  className="group relative w-full py-6 px-8 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black uppercase tracking-[0.2em] text-sm transition-all shadow-[0_20px_50px_rgba(79,70,229,0.3)] flex items-center justify-center gap-4 active:scale-95 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                  <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  Get a Quote
                </button>
              )}
            </div>

            {/* Form Side */}
            <div className={`lg:col-span-7 transition-all duration-700 ${isFormOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none hidden lg:block'}`}>
              <div className="glass p-8 md:p-12 rounded-[2.5rem] border border-white/10 shadow-2xl relative">
                <button 
                  onClick={() => setIsFormOpen(false)}
                  className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/5 transition-colors text-slate-500 hover:text-white"
                >
                  <X className="w-6 h-6" />
                </button>

                <h3 className="text-3xl font-black text-white mb-2 tracking-tight">Tell us about your project</h3>
                <p className="text-slate-500 mb-10 text-sm uppercase tracking-widest font-bold">Project Inquiry Form</p>

                <form onSubmit={handleWhatsAppSubmit} className="space-y-8">
                  <div className="space-y-4">
                    <label className="text-xs uppercase tracking-[0.2em] font-black text-slate-400 ml-1 block">Business Type</label>
                    <div className="relative group">
                      <select 
                        required
                        value={businessType}
                        onChange={(e) => setBusinessType(e.target.value)}
                        className="w-full bg-slate-900/50 border border-white/10 rounded-2xl py-4 px-6 appearance-none focus:outline-none focus:border-indigo-500/50 transition-all text-slate-200"
                      >
                        <option value="" disabled className="bg-slate-900">Select business type</option>
                        {BUSINESS_TYPES.map(type => (
                          <option key={type} value={type} className="bg-slate-900">{type}</option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 pointer-events-none group-focus-within:rotate-180 transition-transform" />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-xs uppercase tracking-[0.2em] font-black text-slate-400 ml-1 block">Requested Service (Multiple choice)</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {SERVICES.map(service => (
                        <button
                          key={service}
                          type="button"
                          onClick={() => toggleService(service)}
                          className={`flex items-center justify-between px-5 py-4 rounded-xl border text-sm font-bold transition-all ${
                            selectedServices.includes(service) 
                            ? 'bg-indigo-600/20 border-indigo-500 text-indigo-100 shadow-[0_0_15px_rgba(99,102,241,0.1)]' 
                            : 'bg-slate-900/50 border-white/5 text-slate-400 hover:border-white/20'
                          }`}
                        >
                          {service}
                          {selectedServices.includes(service) && <Check className="w-4 h-4" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-xs uppercase tracking-[0.2em] font-black text-slate-400 ml-1 block">Project Description (Optional)</label>
                    <textarea 
                      placeholder="Briefly describe your vision..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      rows={3}
                      className="w-full bg-slate-900/50 border border-white/10 rounded-2xl py-5 px-6 focus:outline-none focus:border-indigo-500/50 transition-all text-slate-200 resize-none"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-5 rounded-2xl bg-white text-slate-900 font-black uppercase tracking-[0.2em] text-sm hover:bg-slate-200 transition-all shadow-xl active:scale-95 flex items-center justify-center gap-3"
                  >
                    Continue via WhatsApp
                    <MessageCircle className="w-5 h-5" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;