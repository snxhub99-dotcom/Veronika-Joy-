
import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, Loader2 } from 'lucide-react';
import { getRestoBotResponse } from '../services/geminiService';

const RestoBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string }[]>([
    { role: 'bot', text: "Welcome to Resto Jobs. I'm RestoBot, your staffing advisor. How can I assist your restaurant today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    const botMsg = await getRestoBotResponse(userMsg);
    setMessages(prev => [...prev, { role: 'bot', text: botMsg || "I'm sorry, I couldn't process that." }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      {isOpen ? (
        <div className="w-80 sm:w-96 h-[500px] glass rounded-2xl flex flex-col shadow-2xl border gold-border animate-in fade-in slide-in-from-bottom-10">
          {/* Header */}
          <div className="gold-bg p-4 flex justify-between items-center rounded-t-2xl">
            <div className="flex items-center space-x-2">
              <div className="bg-black/20 p-2 rounded-full">
                <Bot size={20} className="text-white" />
              </div>
              <span className="font-bold text-white tracking-wide">RestoBot Advisor</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-black/40">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl flex items-start space-x-2 ${
                  m.role === 'user' ? 'bg-[#D4AF37] text-white' : 'bg-white/10 text-gray-200'
                }`}>
                  <div className="mt-1 flex-shrink-0">
                    {m.role === 'user' ? <User size={14} /> : <Bot size={14} />}
                  </div>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{m.text}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white/10 text-gray-200 p-3 rounded-2xl flex items-center space-x-2">
                  <Loader2 size={16} className="animate-spin text-[#D4AF37]" />
                  <span className="text-xs">Thinking...</span>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 bg-black/60 rounded-b-2xl border-t border-white/10">
            <div className="flex space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about fees, matching..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
              />
              <button
                onClick={handleSend}
                disabled={isLoading}
                className="bg-[#D4AF37] p-2 rounded-xl text-white hover:bg-[#B38728] transition-colors disabled:opacity-50"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="gold-btn w-14 h-14 rounded-full flex items-center justify-center shadow-2xl relative animate-bounce hover:animate-none group"
        >
          <div className="absolute -top-2 -right-2 bg-red-500 text-[10px] px-2 py-0.5 rounded-full text-white font-bold">1</div>
          <MessageSquare size={28} />
          <div className="absolute right-16 bg-black/80 text-white text-[10px] px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            Need staff? Ask me!
          </div>
        </button>
      )}
    </div>
  );
};

export default RestoBot;
