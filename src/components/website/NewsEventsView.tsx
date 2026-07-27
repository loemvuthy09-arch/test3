import React from 'react';
import { Calendar, Tag, AlertTriangle, Image as ImageIcon, Award, Sparkles } from 'lucide-react';
import { Language, Announcement } from '../../types';
import { translations } from '../../translations/translations';

interface NewsEventsViewProps {
  currentLang: Language;
  announcements: Announcement[];
}

export const NewsEventsView: React.FC<NewsEventsViewProps> = ({
  currentLang,
  announcements
}) => {
  const t = translations[currentLang];

  const galleryImages = [
    { title: "National Science & STEM Exhibition 2025", url: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=600" },
    { title: "Khmer New Year Cultural Performance", url: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=600" },
    { title: "Annual Football Tournament Championship", url: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=600" },
    { title: "Robotics Competition Gold Medal Winners", url: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=600" },
  ];

  return (
    <div className="space-y-12 max-w-7xl mx-auto pb-16 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white rounded-3xl p-8 sm:p-12 space-y-3 shadow-xl">
        <span className="px-3 py-1 bg-white/20 text-blue-200 rounded-full text-xs font-bold uppercase tracking-wider">
          School News & Events
        </span>
        <h1 className={`text-3xl sm:text-4xl font-black ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
          {currentLang === 'kh' ? 'ព័ត៌មាន និងព្រឹត្តិការណ៍សាលារៀន' : 'Latest News, Notices & Events'}
        </h1>
        <p className={`text-xs sm:text-sm text-blue-100 max-w-2xl leading-relaxed ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
          Stay updated with school announcements, upcoming exam schedules, parent-teacher meetings, and student achievements.
        </p>
      </div>

      {/* Announcements Stream */}
      <div className="space-y-4">
        <h2 className={`text-xl font-bold text-slate-800 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
          {currentLang === 'kh' ? 'សេចក្តីប្រកាសព័ត៌មានផ្លូវការ' : 'Official School Announcements'}
        </h2>

        <div className="space-y-4">
          {announcements.map((a) => (
            <div
              key={a.id}
              className={`p-6 rounded-3xl border transition space-y-3 ${
                a.isUrgent
                  ? 'bg-rose-50/50 border-rose-200 ring-1 ring-rose-200'
                  : 'bg-white border-slate-100 shadow-xs'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {a.isUrgent && (
                    <span className="flex items-center gap-1 px-2.5 py-0.5 bg-rose-600 text-white font-bold text-[10px] rounded-full uppercase tracking-wider">
                      <AlertTriangle className="w-3 h-3" />
                      Urgent
                    </span>
                  )}
                  <span className="px-2.5 py-0.5 bg-blue-50 text-blue-700 font-bold text-[11px] rounded-full">
                    {a.category}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{a.date}</span>
                </div>
              </div>

              <div>
                <h3 className={`text-base font-bold text-slate-800 mb-1 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                  {currentLang === 'kh' ? a.titleKh : a.titleEn}
                </h3>
                <p className={`text-xs text-slate-600 leading-relaxed ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                  {currentLang === 'kh' ? a.contentKh : a.contentEn}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                <span>Posted by: {currentLang === 'kh' ? a.authorKh : a.authorEn}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Campus Photo Gallery */}
      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xs space-y-6">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <ImageIcon className="w-5 h-5 text-blue-600" />
          <h2 className={`text-xl font-bold text-slate-800 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {currentLang === 'kh' ? 'រូបភាពសកម្មភាពសាលារៀន' : 'Campus Life Gallery'}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {galleryImages.map((img, idx) => (
            <div key={idx} className="group relative rounded-2xl overflow-hidden shadow-xs border border-slate-100">
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-48 object-cover group-hover:scale-105 transition duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-90 p-4 flex items-end">
                <p className="text-white text-xs font-bold leading-snug">{img.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
