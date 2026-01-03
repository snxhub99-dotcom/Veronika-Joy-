
import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, Globe, Instagram, Linkedin, Twitter, MapPin } from 'lucide-react';
import { LOGO_URL, CONTACT_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center">
              <img src={LOGO_URL} alt="Resto Jobs" className="h-14 w-auto brightness-110" />
              <div className="ml-3">
                <span className="text-2xl font-bold gold-gradient block">RESTO JOBS</span>
                <span className="text-[10px] tracking-[0.3em] text-gray-500 uppercase font-bold">Premium Brand</span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Redefining hospitality recruitment through premium networks and AI-driven intelligence. Your partner in building world-class restaurant teams.
            </p>
            <div className="flex space-x-4">
              {[Instagram, Linkedin, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-[#D4AF37] hover:text-black transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-widest gold-text">Agency</h4>
            <ul className="space-y-4">
              {['Home', 'Services', 'Commercials', 'Privacy Policy', 'Terms of Service'].map((link) => (
                <li key={link}>
                  <Link to="/" className="text-gray-400 hover:text-[#D4AF37] text-sm transition-colors">{link}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div className="space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-widest gold-text">Hubs</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-gray-400 text-sm">
                <MapPin size={18} className="gold-text flex-shrink-0" />
                <span>Mumbai, HQ - BKC Business District</span>
              </li>
              <li className="flex items-start space-x-3 text-gray-400 text-sm">
                <MapPin size={18} className="gold-text flex-shrink-0" />
                <span>Delhi NCR - Aerocity</span>
              </li>
              <li className="flex items-start space-x-3 text-gray-400 text-sm">
                <MapPin size={18} className="gold-text flex-shrink-0" />
                <span>Bangalore - Indiranagar Hub</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-widest gold-text">Direct Line</h4>
            <div className="space-y-4">
              <a 
                href={`https://wa.me/${CONTACT_INFO.whatsapp}`} 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-gray-400 hover:text-[#D4AF37] transition-colors group"
              >
                <Phone size={18} className="gold-text group-hover:scale-110 transition-transform" />
                <span className="text-sm font-medium">+91 {CONTACT_INFO.whatsappDisplay}</span>
              </a>
              <a href={`mailto:${CONTACT_INFO.email}`} className="flex items-center space-x-3 text-gray-400 hover:text-[#D4AF37] transition-colors group">
                <Mail size={18} className="gold-text group-hover:scale-110 transition-transform" />
                <span className="text-sm font-medium">{CONTACT_INFO.email}</span>
              </a>
              <a href={`https://${CONTACT_INFO.website}`} target="_blank" className="flex items-center space-x-3 text-gray-400 hover:text-[#D4AF37] transition-colors group">
                <Globe size={18} className="gold-text group-hover:scale-110 transition-transform" />
                <span className="text-sm font-medium">{CONTACT_INFO.website}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-xs text-gray-500">© 2025 Resto Jobs - A unit of Harigan Automation Digital. All rights reserved.</p>
          <p className="text-xs text-gray-500 italic">"Luxury Staffing, Redefined."</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
