
import React, { useState } from 'react';
import { ChefHat, MapPin, IndianRupee, MessageSquare, Send, CheckCircle } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const HireNow: React.FC = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    restaurantName: '',
    location: '',
    position: '',
    salary: '',
    details: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      setSubmitted(true);
      // Simulate API call
      console.log("Requirement Submitted:", formData);
    }
  };

  if (submitted) {
    return (
      <div className="pt-40 pb-24 min-h-screen flex items-center justify-center px-4">
        <div className="glass max-w-lg w-full p-12 rounded-[40px] text-center space-y-8 animate-in zoom-in duration-700">
          <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center mx-auto border border-green-500/30">
            <CheckCircle size={48} className="text-green-500" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold">Requirement <br /><span className="gold-gradient">Received</span></h2>
          <p className="text-gray-400">Our senior advisor will review your needs and contact you within 4 business hours.</p>
          <div className="pt-8">
            <a 
              href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hi! I just submitted a requirement for ${formData.position} at ${formData.restaurantName}.`}
              target="_blank"
              rel="noopener noreferrer"
              className="gold-btn w-full py-4 rounded-xl font-bold flex justify-center items-center space-x-2"
            >
              <MessageSquare size={20} />
              <span>Priority WhatsApp Handoff</span>
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 min-h-screen bg-black px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold">Start Your <span className="gold-gradient">Search</span></h1>
          <p className="text-gray-400">Provide your requirements and our AI will begin matching you with top talent instantly.</p>
        </div>

        {/* Progress Bar */}
        <div className="flex justify-between items-center mb-12 relative">
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white/5 -z-10"></div>
          <div className="absolute top-1/2 left-0 h-0.5 gold-bg -z-10 transition-all duration-500" style={{ width: `${(step - 1) * 50}%` }}></div>
          {[1, 2, 3].map((s) => (
            <div 
              key={s} 
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ${
                step >= s ? 'gold-bg text-black scale-110' : 'bg-black border border-white/20 text-gray-500'
              }`}
            >
              {s}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="glass p-8 md:p-12 rounded-[40px] border border-white/5 space-y-8 animate-in fade-in duration-500">
          {step === 1 && (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold flex items-center space-x-3">
                <ChefHat className="gold-text" />
                <span>Basic Information</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Restaurant / Brand Name</label>
                  <input 
                    type="text" required 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-[#D4AF37]"
                    value={formData.restaurantName}
                    onChange={(e) => setFormData({...formData, restaurantName: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Operating City</label>
                  <input 
                    type="text" required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-[#D4AF37]"
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                  />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold flex items-center space-x-3">
                <IndianRupee className="gold-text" />
                <span>Role & Budget</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Position Needed</label>
                  <input 
                    type="text" placeholder="e.g. Sous Chef" required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-[#D4AF37]"
                    value={formData.position}
                    onChange={(e) => setFormData({...formData, position: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Monthly Salary Budget</label>
                  <input 
                    type="text" placeholder="e.g. ₹60,000" required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-[#D4AF37]"
                    value={formData.salary}
                    onChange={(e) => setFormData({...formData, salary: e.target.value})}
                  />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold flex items-center space-x-3">
                <MessageSquare className="gold-text" />
                <span>Special Requirements</span>
              </h3>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Additional Details (Experience, Cuisines, etc.)</label>
                <textarea 
                  rows={4} required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-[#D4AF37] resize-none"
                  value={formData.details}
                  onChange={(e) => setFormData({...formData, details: e.target.value})}
                ></textarea>
              </div>
            </div>
          )}

          <div className="flex justify-between pt-8 border-t border-white/5">
            <button 
              type="button" 
              onClick={() => setStep(step - 1)}
              className={`text-gray-500 font-bold uppercase tracking-widest text-sm hover:text-white transition-colors ${step === 1 ? 'invisible' : ''}`}
            >
              Back
            </button>
            <button 
              type="submit"
              className="gold-btn px-12 py-4 rounded-xl font-bold flex items-center space-x-2 shadow-xl shadow-[#D4AF37]/20"
            >
              <span>{step === 3 ? 'Finish & Submit' : 'Next Step'}</span>
              <Send size={18} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default HireNow;
