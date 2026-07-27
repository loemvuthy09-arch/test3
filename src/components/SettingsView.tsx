import React, { useState } from 'react';
import { Settings, Globe, RefreshCw, Save, Building2 } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations/translations';

interface SettingsViewProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  onResetData: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  currentLang,
  onLanguageChange,
  onResetData
}) => {
  const t = translations[currentLang];

  const [schoolNameEn, setSchoolNameEn] = useState('DON BOSCO POIPET');
  const [schoolNameKh, setSchoolNameKh] = useState('សាលាដុនបូស្កូ ប៉ោយប៉ែត');
  const [phone, setPhone] = useState('+855 (0)54 967 123');
  const [email, setEmail] = useState('info@donboscopoipet.org');
  const [address, setAddress] = useState('Palilai 1 Village, Sangkat Poipet, Poipet City, Banteay Meanchey, Cambodia');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300 max-w-4xl">
      
      {/* Header */}
      <div>
        <h2 className={`text-xl sm:text-2xl font-bold text-slate-800 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
          {t.settings.title}
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">{t.settings.subtitle}</p>
      </div>

      {/* Language Preference Box */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xs space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <Globe className="w-5 h-5 text-blue-600" />
          <h3 className={`font-bold text-slate-800 text-sm ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {t.language}
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => onLanguageChange('en')}
            className={`p-4 rounded-2xl border flex items-center justify-between transition ${
              currentLang === 'en'
                ? 'bg-blue-50 border-blue-500 text-blue-900 ring-2 ring-blue-500/20'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">🇬🇧</span>
              <div className="text-left">
                <p className="font-bold text-xs">English</p>
                <p className="text-[10px] text-slate-500">Default English interface</p>
              </div>
            </div>
            {currentLang === 'en' && <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />}
          </button>

          <button
            type="button"
            onClick={() => onLanguageChange('kh')}
            className={`p-4 rounded-2xl border flex items-center justify-between transition ${
              currentLang === 'kh'
                ? 'bg-blue-50 border-blue-500 text-blue-900 ring-2 ring-blue-500/20'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">🇰🇭</span>
              <div className="text-left">
                <p className="font-bold text-xs font-khmer">ភាសាខ្មែរ (Khmer)</p>
                <p className="text-[10px] text-slate-500">កំណត់ជាភាសាខ្មែរពេញលេញ</p>
              </div>
            </div>
            {currentLang === 'kh' && <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />}
          </button>
        </div>
      </div>

      {/* School Information Form */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xs space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <Building2 className="w-5 h-5 text-indigo-600" />
          <h3 className={`font-bold text-slate-800 text-sm ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {currentLang === 'kh' ? 'ព័ត៌មានទូទៅរបស់សាលារៀន' : 'School Profile & Metadata'}
          </h3>
        </div>

        <form onSubmit={handleSaveSettings} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-600 font-semibold mb-1">{t.settings.schoolNameEn}</label>
              <input
                type="text"
                value={schoolNameEn}
                onChange={(e) => setSchoolNameEn(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>

            <div>
              <label className="block text-slate-600 font-semibold mb-1">{t.settings.schoolNameKh}</label>
              <input
                type="text"
                value={schoolNameKh}
                onChange={(e) => setSchoolNameKh(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-khmer"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-600 font-semibold mb-1">{t.settings.phone}</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>

            <div>
              <label className="block text-slate-600 font-semibold mb-1">{t.settings.email}</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-600 font-semibold mb-1">{t.settings.address}</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            {savedSuccess && (
              <span className="text-emerald-600 font-bold text-xs">
                {currentLang === 'kh' ? 'បានរក្សាទុកការកំណត់!' : 'Settings saved successfully!'}
              </span>
            )}
            <button
              type="submit"
              className="ml-auto flex items-center gap-1.5 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition"
            >
              <Save className="w-4 h-4" />
              <span>{t.common.save}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Reset Data Section */}
      <div className="bg-rose-50/50 p-6 rounded-3xl border border-rose-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h4 className={`font-bold text-rose-900 text-sm ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {t.settings.resetData}
          </h4>
          <p className="text-xs text-rose-600 mt-0.5">
            {t.settings.resetNotice}
          </p>
        </div>

        <button
          onClick={() => {
            if (window.confirm(t.common.confirmDelete)) {
              onResetData();
            }
          }}
          className="flex items-center gap-1.5 px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-xs shadow-md transition self-start sm:self-auto"
        >
          <RefreshCw className="w-4 h-4" />
          <span>{t.settings.resetData}</span>
        </button>
      </div>

    </div>
  );
};
