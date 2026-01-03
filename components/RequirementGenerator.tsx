
import React, { useState } from 'react';
import { Sparkles, FileText, Download, Copy, Check, RotateCcw } from 'lucide-react';
import { generateRecruitmentChecklist } from '../services/geminiService';
import { ChecklistResult } from '../types';

const RequirementGenerator: React.FC = () => {
  const [formData, setFormData] = useState({ position: '', experience: '3-5', location: 'Mumbai' });
  const [result, setResult] = useState<ChecklistResult | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.position) return;

    setIsGenerating(true);
    const data = await generateRecruitmentChecklist(formData.position, formData.experience, formData.location);
    setResult(data);
    setIsGenerating(false);
  };

  const copyToClipboard = () => {
    if (!result) return;
    const text = `${result.title}\n\nRequirements:\n${result.items.join('\n')}\n\nSalary Advice: ${result.salaryAdvice}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto glass p-8 rounded-3xl border border-white/10 shadow-2xl">
      {!result ? (
        <div className="space-y-6">
          <div className="text-center mb-8">
            <div className="inline-flex p-3 rounded-2xl bg-[#D4AF37]/10 mb-4">
              <Sparkles className="gold-text" size={32} />
            </div>
            <h3 className="text-3xl font-bold mb-2">AI Job Requirement Generator</h3>
            <p className="text-gray-400">Instantly generate a professional recruitment checklist tailored to your needs.</p>
          </div>

          <form onSubmit={handleGenerate} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Position</label>
              <input 
                type="text" 
                placeholder="e.g. Executive Chef" 
                required
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]"
                value={formData.position}
                onChange={(e) => setFormData({...formData, position: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Exp. Range (Years)</label>
              <select 
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]"
                value={formData.experience}
                onChange={(e) => setFormData({...formData, experience: e.target.value})}
              >
                <option value="1-2">1-2 Years</option>
                <option value="3-5">3-5 Years</option>
                <option value="5-8">5-8 Years</option>
                <option value="8-12">8-12 Years</option>
                <option value="12+">12+ Years</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Location</label>
              <input 
                type="text" 
                placeholder="e.g. Mumbai" 
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]"
                value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
              />
            </div>
            <div className="md:col-span-3 pt-4">
              <button 
                type="submit" 
                disabled={isGenerating}
                className="w-full gold-btn py-4 rounded-xl font-bold text-lg flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <RotateCcw className="animate-spin" size={24} />
                    <span>Analyzing Trends...</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={24} />
                    <span>Generate Checklist</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="space-y-6 animate-in fade-in zoom-in duration-500">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold gold-text flex items-center space-x-2">
              <FileText size={24} />
              <span>{result.title}</span>
            </h3>
            <div className="flex space-x-2">
              <button 
                onClick={copyToClipboard}
                className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-colors text-gray-300"
              >
                {copied ? <Check size={20} className="text-green-500" /> : <Copy size={20} />}
              </button>
              <button 
                onClick={() => setResult(null)}
                className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-colors text-gray-300"
              >
                <RotateCcw size={20} />
              </button>
            </div>
          </div>

          <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
            <div className="bg-black/60 p-6 rounded-2xl border border-white/5">
              <h4 className="text-sm font-bold uppercase tracking-widest gold-text mb-4">Requirement Checklist</h4>
              <ul className="space-y-3">
                {result.items.map((item, i) => (
                  <li key={i} className="flex items-start space-x-3 text-sm text-gray-300">
                    <span className="w-5 h-5 bg-[#D4AF37]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={12} className="gold-text" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#D4AF37]/5 p-6 rounded-2xl border border-[#D4AF37]/20">
              <h4 className="text-sm font-bold uppercase tracking-widest gold-text mb-2">Market Salary Insight</h4>
              <p className="text-sm text-gray-300 leading-relaxed italic">{result.salaryAdvice}</p>
            </div>
          </div>

          <button className="w-full bg-white/5 hover:bg-white/10 py-4 rounded-xl flex justify-center items-center space-x-2 text-sm font-bold transition-all mt-4 border border-white/10">
            <Download size={20} className="gold-text" />
            <span>Download PDF Checklist</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default RequirementGenerator;
