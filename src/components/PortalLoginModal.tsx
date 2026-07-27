import React, { useState } from 'react';
import { Lock, Shield, User, Eye, EyeOff, AlertCircle, X, Key, CheckCircle2, GraduationCap, Briefcase, UserX } from 'lucide-react';
import { Language } from '../types';
import { DonBoscoLogo } from './DonBoscoLogo';

export type UserRole = 'student' | 'teacher' | 'manager';

interface PortalLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (role: 'teacher' | 'manager', label: string) => void;
  currentLang: Language;
}

export const PortalLoginModal: React.FC<PortalLoginModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
  currentLang
}) => {
  const [selectedRole, setSelectedRole] = useState<UserRole>('teacher');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (selectedRole === 'student') {
      setErrorMsg(
        currentLang === 'kh'
          ? 'សិស្សមិនមានសិទ្ធិចូលប្រើប្រាស់ច្រកគ្រប់គ្រងសាលាទេ។ ច្រកនេះសម្រាប់តែលោកគ្រូ-អ្នកគ្រូ និងអ្នកគ្រប់គ្រងប៉ុណ្ណោះ។'
          : 'Access Denied: Students are not permitted to access the Management Portal. This portal is strictly for Teachers and Managers.'
      );
      return;
    }

    const trimmedPw = password.trim().toLowerCase();

    if (!trimmedPw) {
      setErrorMsg(
        currentLang === 'kh' ? 'សូមបញ្ចូលពាក្យសម្ងាត់' : 'Please enter password'
      );
      return;
    }

    if (selectedRole === 'manager') {
      const validPw = ['admin123', 'manager123', 'admin', '123456', 'donbosco'];
      if (validPw.includes(trimmedPw)) {
        onLoginSuccess('manager', username.trim() || 'School Manager');
        resetAndClose();
      } else {
        setErrorMsg(
          currentLang === 'kh'
            ? 'ពាក្យសម្ងាត់អ្នកគ្រប់គ្រងមិនត្រឹមត្រូវទេ (ពាក្យសម្ងាត់គំរូ: admin123)'
            : 'Invalid Manager password. (Demo password: admin123)'
        );
      }
    } else if (selectedRole === 'teacher') {
      const validPw = ['teacher123', 'teacher', '123456', 'donbosco'];
      if (validPw.includes(trimmedPw)) {
        onLoginSuccess('teacher', username.trim() || 'Teacher');
        resetAndClose();
      } else {
        setErrorMsg(
          currentLang === 'kh'
            ? 'ពាក្យសម្ងាត់គ្រូបង្រៀនមិនត្រឹមត្រូវទេ (ពាក្យសម្ងាត់គំរូ: teacher123)'
            : 'Invalid Teacher password. (Demo password: teacher123)'
        );
      }
    }
  };

  const handleQuickLogin = (role: 'teacher' | 'manager') => {
    if (role === 'manager') {
      onLoginSuccess('manager', 'School Manager');
    } else {
      onLoginSuccess('teacher', 'Teacher');
    }
    resetAndClose();
  };

  const resetAndClose = () => {
    setPassword('');
    setErrorMsg('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
        
        {/* Top Header Decor */}
        <div className="bg-gradient-to-r from-blue-900 via-slate-900 to-indigo-950 text-white p-6 relative">
          <button
            onClick={resetAndClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <DonBoscoLogo size="md" className="w-12 h-12 ring-2 ring-white/30 rounded-full bg-white p-0.5" />
            <div>
              <h2 className={`font-black text-lg text-white leading-tight ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                {currentLang === 'kh' ? 'ច្រកចូលគ្រប់គ្រងសាលា' : 'Management Portal Login'}
              </h2>
              <p className="text-xs text-blue-300 mt-0.5 font-medium">
                {currentLang === 'kh' ? 'សាលាដុនបូស្កូ ប៉ោយប៉ែត' : 'Don Bosco Technical School Poipet'}
              </p>
            </div>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-5">
          
          {/* Role Selection Tabs */}
          <div>
            <label className={`block text-xs font-bold text-slate-700 mb-2 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {currentLang === 'kh' ? 'ជ្រើសរើសតួនាទី / Role:' : 'Select Your Role:'}
            </label>

            <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-2xl">
              
              {/* Student Role */}
              <button
                type="button"
                onClick={() => {
                  setSelectedRole('student');
                  setErrorMsg(
                    currentLang === 'kh'
                      ? 'សិស្សមិនមានសិទ្ធិចូលប្រើប្រាស់ច្រកគ្រប់គ្រងសាលាទេ។ ច្រកនេះសម្រាប់តែលោកគ្រូ-អ្នកគ្រូ និងអ្នកគ្រប់គ្រងប៉ុណ្ណោះ។'
                      : 'Access Denied: Students cannot access the Management Portal. Restricted to Teachers and Managers.'
                  );
                }}
                className={`py-2 px-2 rounded-xl text-xs font-bold flex flex-col items-center justify-center gap-1 transition ${
                  selectedRole === 'student'
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                <span className={currentLang === 'kh' ? 'font-khmer text-[11px]' : 'text-[11px]'}>
                  {currentLang === 'kh' ? 'សិស្ស' : 'Student'}
                </span>
              </button>

              {/* Teacher Role */}
              <button
                type="button"
                onClick={() => {
                  setSelectedRole('teacher');
                  setErrorMsg('');
                  if (!username) setUsername('teacher');
                }}
                className={`py-2 px-2 rounded-xl text-xs font-bold flex flex-col items-center justify-center gap-1 transition ${
                  selectedRole === 'teacher'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                }`}
              >
                <Briefcase className="w-4 h-4" />
                <span className={currentLang === 'kh' ? 'font-khmer text-[11px]' : 'text-[11px]'}>
                  {currentLang === 'kh' ? 'លោកគ្រូ-អ្នកគ្រូ' : 'Teacher'}
                </span>
              </button>

              {/* Manager Role */}
              <button
                type="button"
                onClick={() => {
                  setSelectedRole('manager');
                  setErrorMsg('');
                  if (!username) setUsername('admin');
                }}
                className={`py-2 px-2 rounded-xl text-xs font-bold flex flex-col items-center justify-center gap-1 transition ${
                  selectedRole === 'manager'
                    ? 'bg-indigo-700 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                }`}
              >
                <Shield className="w-4 h-4" />
                <span className={currentLang === 'kh' ? 'font-khmer text-[11px]' : 'text-[11px]'}>
                  {currentLang === 'kh' ? 'អ្នកគ្រប់គ្រង' : 'Manager'}
                </span>
              </button>

            </div>
          </div>

          {/* Student Access Restricted Notice */}
          {selectedRole === 'student' ? (
            <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl text-rose-800 space-y-2">
              <div className="flex items-start gap-2.5">
                <UserX className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className={`font-bold text-xs text-rose-900 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                    {currentLang === 'kh' ? 'សិស្សមិនអាចចូលប្រើប្រាស់បានទេ' : 'Student Access Restricted'}
                  </h4>
                  <p className={`text-xs text-rose-700 mt-1 leading-relaxed ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                    {currentLang === 'kh'
                      ? 'សិស្សមិនមានសិទ្ធិចូលប្រើប្រាស់ប្រព័ន្ធគ្រប់គ្រងសាលាទេ។ ប្រព័ន្ធនេះត្រូវបានកំណត់សិទ្ធិសម្រាប់តែលោកគ្រូ-អ្នកគ្រូ និងអ្នកគ្រប់គ្រងសាលាប៉ុណ្ណោះ។'
                      : 'Students cannot access the Management Portal. This area is reserved for Teachers and School Managers/Admins.'}
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="w-full py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl transition"
                >
                  {currentLang === 'kh' ? 'ត្រឡប់ទៅគេហទំព័រសាលាវិញ' : 'Return to Website'}
                </button>
              </div>
            </div>
          ) : (
            /* Teacher / Manager Login Form */
            <form onSubmit={handleLogin} className="space-y-4">
              
              {/* Error Message Display */}
              {errorMsg && (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-800 text-xs flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span className={currentLang === 'kh' ? 'font-khmer' : ''}>{errorMsg}</span>
                </div>
              )}

              {/* Username Input */}
              <div>
                <label className={`block text-xs font-bold text-slate-700 mb-1 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                  {currentLang === 'kh' ? 'ឈ្មោះអ្នកប្រើប្រាស់ / ID' : 'Username or ID'}
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder={selectedRole === 'manager' ? 'e.g. admin' : 'e.g. teacher'}
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div>
                <label className={`block text-xs font-bold text-slate-700 mb-1 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                  {currentLang === 'kh' ? 'ពាក្យសម្ងាត់' : 'Password'}
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Submit Login Button */}
              <button
                type="submit"
                className={`w-full py-3 rounded-xl text-white font-bold text-xs shadow-md transition transform active:scale-98 flex items-center justify-center gap-2 ${
                  selectedRole === 'manager'
                    ? 'bg-indigo-700 hover:bg-indigo-800'
                    : 'bg-blue-600 hover:bg-blue-700'
                }`}
              >
                <Key className="w-4 h-4" />
                <span className={currentLang === 'kh' ? 'font-khmer' : ''}>
                  {currentLang === 'kh'
                    ? `ចូលប្រើប្រាស់ជា ${selectedRole === 'manager' ? 'អ្នកគ្រប់គ្រង' : 'គ្រូបង្រៀន'}`
                    : `Login to Management Portal as ${selectedRole === 'manager' ? 'Manager' : 'Teacher'}`}
                </span>
              </button>

              {/* Quick Demo Shortcuts */}
              <div className="pt-3 border-t border-slate-100">
                <p className={`text-[11px] text-slate-500 font-bold mb-2 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                  ⚡ {currentLang === 'kh' ? 'ច្រកចូលរហ័សសម្រាប់សាកល្បង:' : 'Quick Demo One-Click Login:'}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleQuickLogin('teacher')}
                    className="px-3 py-2 bg-blue-50 hover:bg-blue-100 text-blue-800 rounded-xl text-[11px] font-bold border border-blue-200/60 flex items-center justify-center gap-1.5 transition"
                  >
                    <Briefcase className="w-3.5 h-3.5 text-blue-600" />
                    <span>🔑 Teacher Demo</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleQuickLogin('manager')}
                    className="px-3 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-900 rounded-xl text-[11px] font-bold border border-indigo-200/60 flex items-center justify-center gap-1.5 transition"
                  >
                    <Shield className="w-3.5 h-3.5 text-indigo-600" />
                    <span>🔑 Manager Demo</span>
                  </button>
                </div>
              </div>

            </form>
          )}

        </div>

      </div>
    </div>
  );
};
