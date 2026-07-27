import React from 'react';
import { ShieldCheck, Award, Heart, Compass, CheckCircle2, Building2 } from 'lucide-react';
import { Language } from '../../types';
import { translations } from '../../translations/translations';

interface AboutViewProps {
  currentLang: Language;
}

export const AboutView: React.FC<AboutViewProps> = ({ currentLang }) => {
  const t = translations[currentLang];

  return (
    <div className="space-y-12 max-w-7xl mx-auto pb-16 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white rounded-3xl p-8 sm:p-12 space-y-4 shadow-xl">
        <span className="px-3 py-1 bg-white/20 text-blue-200 rounded-full text-xs font-bold uppercase tracking-wider">
          About Our School
        </span>
        <h1 className={`text-3xl sm:text-4xl font-black ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
          {currentLang === 'kh' ? 'អំពីសាលាដុនបូស្កូ ប៉ោយប៉ែត' : 'Don Bosco Poipet'}
        </h1>
        <p className={`text-xs sm:text-sm text-blue-100 max-w-2xl leading-relaxed ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
          Don Bosco Poipet is a non-profit educational institution managed by the Salesians of Don Bosco in Poipet, Banteay Meanchey Province. We provide free and affordable technical, vocational, and general education to empower youth in northwestern Cambodia.
        </p>
      </div>

      {/* Vision, Mission, Core Values */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xs space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Compass className="w-5 h-5" />
          </div>
          <h3 className={`font-bold text-slate-800 text-base ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {currentLang === 'kh' ? 'ចក្ខុវិស័យ (Vision)' : 'Our Vision'}
          </h3>
          <p className={`text-xs text-slate-600 leading-relaxed ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            To be Cambodia's premier international school, inspiring students to excel academically, innovate courageously, and uphold strong moral and Khmer cultural values.
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xs space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <Award className="w-5 h-5" />
          </div>
          <h3 className={`font-bold text-slate-800 text-base ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {currentLang === 'kh' ? 'បេសកកម្ម (Mission)' : 'Our Mission'}
          </h3>
          <p className={`text-xs text-slate-600 leading-relaxed ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            Provide a supportive, technology-rich K-12 learning environment that develops critical thinkers, fluent bilingual communicators, and compassionate global citizens.
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xs space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <Heart className="w-5 h-5" />
          </div>
          <h3 className={`font-bold text-slate-800 text-base ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {currentLang === 'kh' ? 'តម្លៃស្នូល (Core Values)' : 'Core Values'}
          </h3>
          <p className={`text-xs text-slate-600 leading-relaxed ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            Integrity, Academic Excellence, Cultural Respect, Innovation, Perseverance, and Community Leadership.
          </p>
        </div>
      </div>

      {/* Principal's Welcome Message */}
      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-4">
          <img
            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600"
            alt="School Principal"
            className="w-full h-80 object-cover rounded-2xl shadow-md"
          />
        </div>

        <div className="lg:col-span-8 space-y-4">
          <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full font-bold text-xs uppercase tracking-wider">
            Message from the Principal
          </span>
          <h2 className={`text-2xl font-bold text-slate-900 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {currentLang === 'kh' ? 'សារផ្លូវការពីលោកនាយកសាលា' : 'Welcome to BrightEdu International School'}
          </h2>
          <p className={`text-xs text-slate-600 leading-relaxed italic ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            "Education is not merely about transmitting facts; it is about kindling curiosity and building character. At BrightEdu, we treat every student as an individual with unique potential. Our dedicated international and national faculty members work together to ensure your child receives an extraordinary education."
          </p>

          <div className="pt-2 border-t border-slate-100">
            <p className="font-extrabold text-slate-900 text-sm">Dr. Michael Henderson, Ph.D.</p>
            <p className="text-xs text-blue-600 font-semibold">School Principal & Academic Director</p>
          </div>
        </div>
      </div>

      {/* Accreditation & Quality Standards */}
      <div className="bg-slate-900 text-white p-8 rounded-3xl space-y-6">
        <h3 className={`text-xl font-bold text-center ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
          {currentLang === 'kh' ? 'ការទទួលស្គាល់ផ្លូវការ និងដៃគូអប់រំ' : 'Official Accreditations & Educational Partners'}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-center">
          <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700 space-y-2">
            <ShieldCheck className="w-8 h-8 text-blue-400 mx-auto" />
            <h4 className="font-bold text-white">MoEYS Cambodia</h4>
            <p className="text-slate-400 text-[11px]">Fully accredited by the Ministry of Education, Youth and Sport.</p>
          </div>

          <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700 space-y-2">
            <Award className="w-8 h-8 text-indigo-400 mx-auto" />
            <h4 className="font-bold text-white">Cambridge Assessment</h4>
            <p className="text-slate-400 text-[11px]">Registered Cambridge English & Science Assessment Center.</p>
          </div>

          <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700 space-y-2">
            <Building2 className="w-8 h-8 text-emerald-400 mx-auto" />
            <h4 className="font-bold text-white">STEM Education Alliance</h4>
            <p className="text-slate-400 text-[11px]">Partnered with regional robotics and technology foundations.</p>
          </div>
        </div>
      </div>

    </div>
  );
};
