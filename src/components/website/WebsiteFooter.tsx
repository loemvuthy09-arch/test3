import React from 'react';
import { Phone, Mail, MapPin, Facebook, Globe, ShieldCheck, Heart } from 'lucide-react';
import { Language, WebsiteTab } from '../../types';
import { translations } from '../../translations/translations';
import { DonBoscoLogo } from '../DonBoscoLogo';

interface WebsiteFooterProps {
  currentLang: Language;
  onSelectTab: (tab: WebsiteTab) => void;
}

export const WebsiteFooter: React.FC<WebsiteFooterProps> = ({
  currentLang,
  onSelectTab
}) => {
  const t = translations[currentLang];

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <DonBoscoLogo size="md" className="w-10 h-10" />
              <div>
                <h3 className={`font-black text-lg text-white ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                  {currentLang === 'kh' ? 'សាលាដុនបូស្កូ ប៉ោយប៉ែត' : 'DON BOSCO POIPET'}
                </h3>
                <p className="text-[10px] text-blue-400 font-bold uppercase">
                  Poipet, Banteay Meanchey, Cambodia
                </p>
              </div>
            </div>

            <p className={`text-xs text-slate-400 leading-relaxed max-w-sm ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {t.website.heroSubtitle}
            </p>

            <div className="flex items-center gap-2 pt-2">
              <a href="#" className="w-8 h-8 rounded-xl bg-slate-800 hover:bg-blue-600 text-slate-300 hover:text-white flex items-center justify-center transition">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-xl bg-slate-800 hover:bg-blue-600 text-slate-300 hover:text-white flex items-center justify-center transition">
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className={`font-bold text-white text-xs uppercase tracking-wider ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {currentLang === 'kh' ? 'តំណភ្ជាប់រហ័ស' : 'Quick Links'}
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button onClick={() => onSelectTab('home')} className="hover:text-white transition">
                  {t.website.home}
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('about')} className="hover:text-white transition">
                  {t.website.about}
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('academics')} className="hover:text-white transition">
                  {t.website.academics}
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('admissions')} className="hover:text-white transition">
                  {t.website.admissions}
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('news')} className="hover:text-white transition">
                  {t.website.news}
                </button>
              </li>
            </ul>
          </div>

          {/* Portal Access */}
          <div className="space-y-3">
            <h4 className={`font-bold text-white text-xs uppercase tracking-wider ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {currentLang === 'kh' ? 'ប្រព័ន្ធគ្រប់គ្រង' : 'School System'}
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button onClick={() => onSelectTab('portal')} className="hover:text-blue-400 font-bold transition flex items-center gap-1">
                  <span>Student & Teacher Portal</span>
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('admissions')} className="hover:text-white transition">
                  Online Application Form
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('contact')} className="hover:text-white transition">
                  Campus Visit Booking
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className={`font-bold text-white text-xs uppercase tracking-wider ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {currentLang === 'kh' ? 'អាសយដ្ឋានសាលា' : 'Contact Information'}
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>Palilai 1 Village, Poipet City, Banteay Meanchey</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <span>+855 (0)54 967 123</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <span>info@donboscopoipet.org</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Don Bosco Poipet School. All Rights Reserved.</p>
          <div className="flex items-center gap-4 text-[11px]">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span>•</span>
            <span className="hover:text-slate-400 cursor-pointer">MoEYS & Salesian Education</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
