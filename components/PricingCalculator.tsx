
import React, { useState, useMemo } from 'react';
import { IndianRupee, Info, TrendingUp, CheckCircle2 } from 'lucide-react';
import { SERVICE_MODULES, CONTACT_INFO } from '../constants';

const PricingCalculator: React.FC = () => {
  const [monthlySalary, setMonthlySalary] = useState<number>(30000);
  const [selectedModule, setSelectedModule] = useState(SERVICE_MODULES[0]);

  const calculations = useMemo(() => {
    const annual = monthlySalary * 12;
    const fee = (annual * selectedModule.percentage) / 100;
    const gst = fee * 0.18;
    const total = fee + gst;
    return { annual, fee, gst, total };
  }, [monthlySalary, selectedModule]);

  return (
    <div className="glass p-6 md:p-10 rounded-3xl border gold-border relative overflow-hidden">
      <div className="absolute top-0 right-0 p-8 opacity-10">
        <IndianRupee size={120} className="gold-text" />
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Controls */}
        <div className="space-y-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Smart Fee Calculator</h3>
            <p className="text-gray-400 text-sm">Estimate your recruitment costs instantly based on your budget.</p>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <label className="text-sm font-semibold uppercase tracking-wider text-gray-300">Monthly Salary Offered</label>
              <span className="text-2xl font-bold gold-text">₹{monthlySalary.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min="15000"
              max="250000"
              step="5000"
              value={monthlySalary}
              onChange={(e) => setMonthlySalary(parseInt(e.target.value))}
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#D4AF37]"
            />
            <div className="flex justify-between text-[10px] text-gray-500 uppercase tracking-widest font-bold">
              <span>₹15k</span>
              <span>₹125k</span>
              <span>₹250k</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {SERVICE_MODULES.map((mod) => (
              <button
                key={mod.id}
                onClick={() => setSelectedModule(mod)}
                className={`p-4 rounded-2xl border transition-all text-left ${
                  selectedModule.id === mod.id 
                    ? 'gold-border bg-white/10 ring-1 ring-[#D4AF37]' 
                    : 'border-white/10 bg-transparent hover:border-[#D4AF37]/50'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded uppercase ${selectedModule.id === mod.id ? 'gold-bg text-black' : 'bg-white/10 text-gray-400'}`}>
                    {mod.name.split(' ')[0]}
                  </span>
                  {selectedModule.id === mod.id && <CheckCircle2 size={16} className="gold-text" />}
                </div>
                <div className="text-sm font-bold text-white">{mod.percentage}% Service Fee</div>
                <div className="text-[10px] text-gray-500 mt-1 uppercase">{mod.replacementDays} Days Replacement</div>
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        <div className="bg-black/40 rounded-3xl p-8 border border-white/5 space-y-6">
          <div className="flex items-center space-x-3 text-sm text-[#D4AF37] font-bold uppercase tracking-widest">
            <TrendingUp size={18} />
            <span>Investment Summary</span>
          </div>

          <div className="space-y-4 pt-4 border-b border-white/10 pb-6">
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Annual Salary (CTC)</span>
              <span className="text-lg font-medium">₹{calculations.annual.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Professional Fee ({selectedModule.percentage}%)</span>
              <span className="text-lg font-medium">₹{calculations.fee.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-400">GST (18%)</span>
              <span className="text-lg font-medium text-gray-500">₹{calculations.gst.toLocaleString()}</span>
            </div>
          </div>

          <div className="pt-2">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center space-x-1">
                <span className="text-xl font-bold uppercase">Estimated Total</span>
                <Info size={14} className="text-gray-500" />
              </div>
              <span className="text-3xl font-bold gold-text">₹{Math.round(calculations.total).toLocaleString()}</span>
            </div>
            
            <a 
              href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hi! I want a quote for a position with ₹${monthlySalary} salary using ${selectedModule.name}.`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full gold-btn py-4 rounded-xl flex justify-center items-center space-x-3 font-bold shadow-xl shadow-[#D4AF37]/10"
            >
              <IndianRupee size={20} />
              <span>Get Final WhatsApp Quote</span>
            </a>
            <p className="text-[10px] text-center text-gray-500 mt-4 uppercase tracking-[0.2em]">
              *Terms & conditions apply as per service agreement
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingCalculator;
