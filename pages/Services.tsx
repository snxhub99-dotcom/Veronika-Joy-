
import React from 'react';
import { CheckCircle2, ShieldCheck, Zap, Award, BarChart3, Clock } from 'lucide-react';
import { SERVICE_MODULES } from '../constants';

const Services: React.FC = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-black">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-20 space-y-4">
          <h1 className="text-5xl md:text-7xl font-bold">Our <span className="gold-gradient">Service Tiers</span></h1>
          <p className="text-gray-400 max-w-2xl mx-auto">Meticulously crafted recruitment modules designed to match the scale and urgency of your hospitality business.</p>
        </div>

        {/* Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-24">
          {SERVICE_MODULES.map((mod) => (
            <div key={mod.id} className="glass p-10 rounded-[40px] border border-white/5 relative flex flex-col group hover:border-[#D4AF37]/40 transition-all duration-500 overflow-hidden">
              {mod.id === 'module-2' && (
                <div className="absolute top-10 right-10 gold-bg text-black text-[10px] font-bold px-4 py-1.5 rounded-full tracking-[0.2em] uppercase">Recommended</div>
              )}
              
              <div className="mb-10">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${mod.id === 'module-1' ? 'bg-blue-500/10 text-blue-400' : 'bg-[#D4AF37]/10 text-[#D4AF37]'}`}>
                  {mod.id === 'module-1' ? <CheckCircle2 size={32} /> : <Award size={32} />}
                </div>
                <h3 className="text-3xl font-bold text-white mb-2">{mod.name}</h3>
                <div className="flex items-baseline space-x-2">
                  <span className="text-5xl font-bold gold-gradient">{mod.percentage}%</span>
                  <span className="text-gray-500 text-sm font-bold uppercase tracking-widest">Service Fee</span>
                </div>
                <p className="text-gray-400 mt-6 text-sm leading-relaxed">{mod.description}</p>
              </div>

              <div className="flex-1 space-y-5">
                <div className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Tier Features</div>
                {mod.features.map((f, i) => (
                  <div key={i} className="flex items-center space-x-3">
                    <CheckCircle2 size={18} className="gold-text flex-shrink-0" />
                    <span className="text-sm text-gray-300">{f}</span>
                  </div>
                ))}
              </div>

              <div className="mt-12 pt-8 border-t border-white/5">
                <div className="flex justify-between items-center text-sm font-bold mb-8">
                  <span className="text-gray-500 uppercase tracking-widest">Replacement Period</span>
                  <span className="gold-text">{mod.replacementDays} Days</span>
                </div>
                <button className={`w-full py-5 rounded-2xl font-bold transition-all ${
                  mod.id === 'module-2' ? 'gold-btn' : 'bg-white/5 border border-white/10 hover:border-[#D4AF37] text-white'
                }`}>
                  Choose {mod.name.split(' ')[0]}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div className="py-24">
          <h2 className="text-center text-4xl md:text-6xl font-bold mb-20">The <span className="gold-gradient">Resto Process</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {[
              { title: "Consultation", desc: "Understanding your vision, culture & specific needs.", icon: Zap },
              { title: "Sourcing", desc: "AI-driven mapping of luxury hospitality talent.", icon: BarChart3 },
              { title: "Vetting", desc: "Rigorous 3-step interview & background audit.", icon: ShieldCheck },
              { title: "Placement", desc: "Seamless onboarding & dedicated post-hire support.", icon: Clock },
            ].map((step, i) => (
              <div key={i} className="text-center space-y-6 relative">
                {i < 3 && <div className="hidden md:block absolute top-10 -right-6 w-12 border-t-2 border-dashed border-white/10"></div>}
                <div className="mx-auto w-20 h-20 rounded-full glass border border-[#D4AF37]/30 flex items-center justify-center gold-text mb-6">
                  <step.icon size={36} />
                </div>
                <h4 className="text-xl font-bold text-white">{step.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
