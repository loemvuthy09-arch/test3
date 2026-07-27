import React, { useState } from 'react';
import { Search, Bell, Globe, User, Sparkles, LogOut, Shield, Briefcase } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations/translations';

interface HeaderProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  unreadAnnouncementsCount: number;
  userRole?: 'guest' | 'teacher' | 'manager';
  userDisplayName?: string;
  onLogout?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentLang,
  onLanguageChange,
  searchQuery,
  onSearchChange,
  unreadAnnouncementsCount,
  userRole = 'manager',
  userDisplayName,
  onLogout
}) => {
  const t = translations[currentLang];
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 py-3 transition-all">
      <div className="flex items-center justify-between gap-4">
        
        {/* Search bar */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
          />
        </div>

        {/* Right Section: Language Toggle, Notifications, Profile */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Language Switcher */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              onClick={() => onLanguageChange('en')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                currentLang === 'en'
                  ? 'bg-white text-blue-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              title="Switch to English"
            >
              <span className="text-sm">🇬🇧</span>
              <span>English</span>
            </button>
            <button
              onClick={() => onLanguageChange('kh')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                currentLang === 'kh'
                  ? 'bg-white text-blue-700 shadow-xs font-khmer'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              title="ប្តូរទៅ ភាសាខ្មែរ"
            >
              <span className="text-sm">🇰🇭</span>
              <span>ភាសាខ្មែរ</span>
            </button>
          </div>

          {/* Academic Year Badge */}
          <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 border border-blue-100 rounded-xl text-xs font-medium text-blue-700">
            <Sparkles className="w-3.5 h-3.5 text-blue-500" />
            <span>{t.academicYear}</span>
          </div>

          {/* Notifications Button */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 text-slate-600 hover:bg-slate-100 rounded-xl transition"
              title={t.notifications}
            >
              <Bell className="w-5 h-5" />
              {unreadAnnouncementsCount > 0 && (
                <span className="absolute top-1 right-1 flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500"></span>
                </span>
              )}
            </button>

            {/* Notifications Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-slate-100 p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2">
                  <h4 className="font-semibold text-slate-800 text-sm">{t.notifications}</h4>
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">
                    {unreadAnnouncementsCount} {currentLang === 'kh' ? 'ថ្មី' : 'New'}
                  </span>
                </div>
                <div className="space-y-2 text-xs text-slate-600 max-h-60 overflow-y-auto">
                  <div className="p-2.5 bg-blue-50/60 rounded-xl border border-blue-100">
                    <p className="font-semibold text-slate-800">
                      {currentLang === 'kh' ? 'ការប្រជុំអាណាព្យាបាលសិស្ស' : 'Parent-Teacher Conference'}
                    </p>
                    <p className="text-slate-500 mt-0.5">
                      {currentLang === 'kh' ? 'ថ្ងៃសៅរ៍ វេលាម៉ោង ៨:៣០ ព្រឹក' : 'Saturday at 8:30 AM in Auditorium'}
                    </p>
                  </div>
                  <div className="p-2.5 bg-amber-50/60 rounded-xl border border-amber-100">
                    <p className="font-semibold text-slate-800">
                      {currentLang === 'kh' ? 'ការប្រឡងពាក់កណ្តាលឆមាស' : 'Mid-Term Examinations'}
                    </p>
                    <p className="text-slate-500 mt-0.5">
                      {currentLang === 'kh' ? 'ចាប់ពីថ្ងៃទី១០ ដល់ ១៥ ខែសីហា' : 'Scheduled for August 10 - 15'}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* User Profile Chip */}
          <div className="flex items-center gap-2.5 pl-2 border-l border-slate-200">
            <div className={`w-9 h-9 rounded-xl text-white flex items-center justify-center font-bold text-sm shadow-xs ${
              userRole === 'manager'
                ? 'bg-gradient-to-tr from-indigo-700 to-blue-600'
                : 'bg-gradient-to-tr from-blue-600 to-teal-600'
            }`}>
              {userRole === 'manager' ? <Shield className="w-5 h-5 text-white" /> : <Briefcase className="w-5 h-5 text-white" />}
            </div>
            <div className="hidden md:block text-left">
              <p className="text-xs font-bold text-slate-800 leading-tight">
                {userDisplayName || (userRole === 'manager' ? 'School Manager' : 'Teacher')}
              </p>
              <p className="text-[10px] text-blue-600 font-semibold">
                {userRole === 'manager'
                  ? (currentLang === 'kh' ? '🛡️ អ្នកគ្រប់គ្រងសាលា' : '🛡️ Manager / Admin')
                  : (currentLang === 'kh' ? '👨‍🏫 លោកគ្រូ-អ្នកគ្រូ' : '👨‍🏫 Teacher')}
              </p>
            </div>

            {onLogout && (
              <button
                onClick={onLogout}
                className="p-2 ml-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition"
                title={currentLang === 'kh' ? 'ចាកចេញ' : 'Logout'}
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>

        </div>
      </div>
    </header>
  );
};
