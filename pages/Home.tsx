
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Users, Briefcase, Award, Zap } from 'lucide-react';
import PricingCalculator from '../components/PricingCalculator';
import RequirementGenerator from '../components/RequirementGenerator';
import { TESTIMONIALS, SERVICE_MODULES, CONTACT_INFO } from '../constants';

const Home: React.FC = () => {
  const [tagline, setTagline] = useState('');
  const fullTagline = "Premium Manpower for Restaurants & Cafés";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTagline(fullTagline.slice(0, i));
      i++;
      if (i > fullTagline.length) clearInterval(interval);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Animated Background Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-20"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black"></div>
          {/* Animated Glow Elements */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-[120px] animate-pulse delay-1000"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <div className="inline-block glass px-6 py-2 rounded-full border border-[#D4AF37]/30 mb-8 animate-in fade-in slide-in-from-top-4 duration-1000">
            <span className="gold-text text-sm font-bold tracking-[0.3em] uppercase">The Gold Standard in HR</span>
          </div>
          
          <h1 className="text-5xl md:text-8xl font-bold mb-8 leading-tight">
            Elevating <span className="gold-gradient">Hospitality</span> <br /> 
            Talent Acquisition
          </h1>
          
          <div className="h-10 mb-12">
            <p className="text-xl md:text-2xl text-gray-300 font-light tracking-wide italic">
              {tagline}<span className="animate-pulse gold-text font-bold">|</span>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link 
              to="/hire" 
              className="gold-btn w-full sm:w-auto px-10 py-5 rounded-full text-lg font-bold flex items-center justify-center space-x-3 group"
            >
              <span>Hire Luxury Staff</span>
              <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
            </Link>
            <a 
              href={`https://wa.me/${CONTACT_INFO.whatsapp}`} 
              target="_blank"
              rel="noopener noreferrer"
              className="glass w-full sm:w-auto px-10 py-5 rounded-full text-lg font-bold text-white border border-white/20 hover:border-[#D4AF37] transition-all flex items-center justify-center space-x-3"
            >
              <Zap size={20} className="gold-text" />
              <span>Instant AI Quote</span>
            </a>
          </div>
        </div>

        {/* Floating Stats */}
        <div className="absolute bottom-10 left-0 w-full hidden lg:block">
          <div className="max-w-7xl mx-auto px-4 flex justify-between items-center text-gray-500 uppercase tracking-[0.2em] font-bold text-[10px]">
            <div className="flex items-center space-x-2">
              <span className="gold-text">500+</span>
              <span>Premium Placements</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="gold-text">50+</span>
              <span>Luxury Clients</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="gold-text">98%</span>
              <span>Retention Rate</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="gold-text">15+</span>
              <span>Pan-India Cities</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter Section (On Viewport Entry) */}
      <section className="py-24 bg-black relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { label: "Placements", val: "500+", icon: Users },
              { label: "Partner Brands", val: "50+", icon: Award },
              { label: "Cities covered", val: "15+", icon: Briefcase },
              { label: "Success Rate", val: "99%", icon: Star },
            ].map((stat, i) => (
              <div key={i} className="space-y-4 group">
                <div className="mx-auto w-16 h-16 glass rounded-2xl flex items-center justify-center gold-text group-hover:gold-bg group-hover:text-black transition-all">
                  <stat.icon size={32} />
                </div>
                <div>
                  <div className="text-4xl font-bold gold-gradient">{stat.val}</div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mt-2">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Calculator Section */}
      <section className="py-24 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-6xl font-bold">Transparent <span className="gold-gradient">Commercials</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto">No hidden fees. No complicated contracts. Just premium recruitment tailored to your operational budget.</p>
          </div>
          <PricingCalculator />
        </div>
      </section>

      {/* AI Job Generator Section */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-6xl font-bold">Precision <span className="gold-gradient">Sourcing</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Our AI analyzes thousands of data points to generate perfect recruitment benchmarks for your specific needs.</p>
          </div>
          <RequirementGenerator />
        </div>
      </section>

      {/* Testimonial Carousel Section */}
      <section className="py-24 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4">
           <h2 className="text-center text-4xl md:text-6xl font-bold mb-16">Trusted by the <span className="gold-gradient">Elite</span></h2>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {TESTIMONIALS.map((t) => (
               <div key={t.id} className="glass p-8 rounded-3xl border border-white/5 space-y-6 relative group">
                 <div className="absolute top-8 right-8 text-[#D4AF37]/20 group-hover:text-[#D4AF37]/40 transition-colors">
                   <Star size={40} fill="currentColor" />
                 </div>
                 <div className="flex items-center space-x-4">
                   <img src={t.image} alt={t.name} className="w-14 h-14 rounded-full border-2 gold-border" />
                   <div>
                     <h4 className="font-bold text-white">{t.name}</h4>
                     <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">{t.role}, {t.restaurant}</p>
                   </div>
                 </div>
                 <p className="text-gray-300 italic leading-relaxed">"{t.quote}"</p>
                 <div className="flex text-[#D4AF37]">
                   {[...Array(t.stars)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                 </div>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-[#D4AF37]/5 to-black"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center space-y-8">
          <h2 className="text-4xl md:text-7xl font-bold">Ready to <span className="gold-gradient">Scale?</span></h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">Join the elite restaurants and hotel chains that trust Resto Jobs for their critical talent requirements.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
            <Link to="/hire" className="gold-btn px-12 py-5 rounded-full text-xl font-bold shadow-2xl">Start Hiring Now</Link>
            <Link to="/services" className="text-[#D4AF37] font-bold text-lg hover:underline underline-offset-8">Explore Our Modules</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
