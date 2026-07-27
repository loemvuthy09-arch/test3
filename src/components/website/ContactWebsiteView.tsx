import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, MessageSquare } from 'lucide-react';
import { Language } from '../../types';
import { translations } from '../../translations/translations';
import { SchoolMap } from './SchoolMap';

interface ContactWebsiteViewProps {
  currentLang: Language;
}

export const ContactWebsiteView: React.FC<ContactWebsiteViewProps> = ({ currentLang }) => {
  const t = translations[currentLang];

  const [messageSent, setMessageSent] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMessageSent(true);
  };

  return (
    <div className="space-y-12 max-w-7xl mx-auto pb-16 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-8 sm:p-12 space-y-3 shadow-xl">
        <span className="px-3 py-1 bg-white/20 text-blue-200 rounded-full text-xs font-bold uppercase tracking-wider">
          Contact Us
        </span>
        <h1 className={`text-3xl sm:text-4xl font-black ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
          {t.website.contactTitle}
        </h1>
        <p className={`text-xs sm:text-sm text-blue-100 max-w-2xl leading-relaxed ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
          {t.website.contactSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Contact Cards & Map Info */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xs space-y-4">
            <h3 className={`font-bold text-slate-800 text-base border-b border-slate-100 pb-3 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {currentLang === 'kh' ? 'ព័ត៌មានទំនាក់ទំនងសាលារៀន' : 'School Contact Information'}
            </h3>

            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-slate-800">Poipet Campus Address</p>
                  <p className="text-slate-500">Palilai 1 Village, Sangkat Poipet, Poipet City, Banteay Meanchey Province, Kingdom of Cambodia</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-slate-800">Telephone Lines</p>
                  <p className="text-slate-500">+855 (0)54 967 123 / +855 (0)12 888 777</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-slate-800">Email Address</p>
                  <p className="text-slate-500">info@donboscopoipet.org / admissions@donboscopoipet.org</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-slate-800">Office Working Hours</p>
                  <p className="text-slate-500">Monday - Friday: 07:00 AM - 05:00 PM</p>
                  <p className="text-slate-500">Saturday: 07:30 AM - 11:30 AM</p>
                </div>
              </div>
            </div>
          </div>

      {/* Interactive Google Map with Live GPS Location */}
      <SchoolMap currentLang={currentLang} />
        </div>

        {/* Send Inquiry Form */}
        <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-slate-100 shadow-xs space-y-6">
          <div>
            <h2 className={`text-xl font-bold text-slate-800 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {currentLang === 'kh' ? 'ផ្ញើសារសាកសួរព័ត៌មាន' : 'Send Us a Message'}
            </h2>
            <p className="text-xs text-slate-500 mt-1">Our administrative team will respond to your email within 24 hours.</p>
          </div>

          {messageSent ? (
            <div className="bg-emerald-50 border border-emerald-200 p-8 rounded-3xl text-center space-y-3 animate-in zoom-in-95 duration-200">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h3 className={`text-lg font-bold text-emerald-900 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                {currentLang === 'kh' ? 'បានផ្ញើសារដោយជោគជ័យ!' : 'Message Sent Successfully!'}
              </h3>
              <p className="text-xs text-emerald-700">
                Thank you for contacting BrightEdu. We have received your inquiry and will reply shortly.
              </p>
              <button
                onClick={() => {
                  setMessageSent(false);
                  setFormData({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' });
                }}
                className="px-4 py-2 bg-emerald-700 text-white font-bold text-xs rounded-xl"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Sok Chan"
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="sokchan@gmail.com"
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+855 12 345 678"
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Subject</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Admission & Fees">Admission & Fees</option>
                    <option value="Campus Tour Request">Campus Tour Request</option>
                    <option value="Job Application">Job Application</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Your Message *</label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="How can we help you?"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          )}
        </div>

      </div>

    </div>
  );
};
