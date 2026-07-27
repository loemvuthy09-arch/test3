import React, { useState } from 'react';
import { Plus, Phone, Mail, BookOpen, Edit2, Trash2 } from 'lucide-react';
import { Teacher, Language } from '../types';
import { translations } from '../translations/translations';

interface TeachersViewProps {
  teachers: Teacher[];
  currentLang: Language;
  userRole?: 'guest' | 'teacher' | 'manager';
  onAddTeacher: (teacher: Omit<Teacher, 'id' | 'teacherId'>) => void;
  onEditTeacher: (teacher: Teacher) => void;
  onDeleteTeacher: (id: string) => void;
}

export const TeachersView: React.FC<TeachersViewProps> = ({
  teachers,
  currentLang,
  userRole = 'manager',
  onAddTeacher,
  onEditTeacher,
  onDeleteTeacher
}) => {
  const t = translations[currentLang];

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState<Teacher | null>(null);
  const [replacingTeacher, setReplacingTeacher] = useState<Teacher | null>(null);
  const [selectedReplacementId, setSelectedReplacementId] = useState<string>('');

  const [formData, setFormData] = useState({
    nameEn: '',
    nameKh: '',
    gender: 'Male' as 'Male' | 'Female',
    subject: 'Mathematics',
    phone: '',
    email: '',
    assignedClasses: ['Grade 10A'],
    qualification: 'Bachelor of Education',
    photoUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80',
    status: 'Active' as 'Active' | 'On Leave'
  });

  const handleOpenAddModal = () => {
    setEditingTeacher(null);
    setFormData({
      nameEn: '',
      nameKh: '',
      gender: 'Male',
      subject: 'Mathematics',
      phone: '',
      email: '',
      assignedClasses: ['Grade 10A'],
      qualification: 'Bachelor of Education',
      photoUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80',
      status: 'Active'
    });
    setShowAddModal(true);
  };

  const handleOpenEditModal = (teacher: Teacher) => {
    setEditingTeacher(teacher);
    setFormData({
      nameEn: teacher.nameEn,
      nameKh: teacher.nameKh,
      gender: teacher.gender,
      subject: teacher.subject,
      phone: teacher.phone,
      email: teacher.email,
      assignedClasses: teacher.assignedClasses,
      qualification: teacher.qualification,
      photoUrl: teacher.photoUrl,
      status: teacher.status
    });
    setShowAddModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingTeacher) {
      onEditTeacher({ ...editingTeacher, ...formData });
    } else {
      onAddTeacher(formData);
    }
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className={`text-xl sm:text-2xl font-bold text-slate-800 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {t.teachers.title}
            </h2>
            <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-extrabold ${
              userRole === 'manager' ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-700'
            }`}>
              {userRole === 'manager' 
                ? (currentLang === 'kh' ? '🛡️ អ្នកគ្រប់គ្រង (មានសិទ្ធិកែប្រែ/ជំនួស)' : '🛡️ Manager (Full Access)') 
                : (currentLang === 'kh' ? '👁️ គ្រូបង្រៀន (មើលតែប៉ុណ្ណោះ)' : '👁️ Teacher (Read Only)')}
            </span>
          </div>
          <p className="text-xs text-slate-500">{t.teachers.subtitle}</p>
        </div>

        {userRole === 'manager' ? (
          <button
            onClick={handleOpenAddModal}
            className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-md transition transform active:scale-95 self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>{t.teachers.addNewTeacher}</span>
          </button>
        ) : (
          <div className="px-3 py-1.5 bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-medium rounded-xl flex items-center gap-1.5">
            <span>🔒</span>
            <span>{currentLang === 'kh' ? 'មានតែអ្នកគ្រប់គ្រង (Manager) ទេ ដែលអាចកែប្រែ ឬផ្លាស់ប្តូរគ្រូបង្រៀន' : 'Only Managers can add, edit, or replace teachers.'}</span>
          </div>
        )}
      </div>

      {/* Role Privilege Banner */}
      {userRole === 'teacher' && (
        <div className="p-3.5 bg-blue-50/80 border border-blue-200 rounded-2xl text-xs text-blue-900 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-base">👨‍🏫</span>
            <p>
              <strong>{currentLang === 'kh' ? 'របៀបគ្រូបង្រៀន (Teacher Access):' : 'Logged in as Teacher:'}</strong>{' '}
              {currentLang === 'kh' 
                ? 'លោកអ្នកអាចមើលបញ្ជីគ្រូបង្រៀន។ ប្រសិនបើត្រូវការផ្លាស់ប្តូរ ឬជំនួសគ្រូ សូមទាក់ទងអ្នកគ្រប់គ្រង (Manager)។'
                : 'You can view the staff directory. Teacher replacement & editing privileges are reserved for Managers.'}
            </p>
          </div>
        </div>
      )}

      {/* Teachers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teachers.map((teacher) => (
          <div
            key={teacher.id}
            className="bg-white p-5 rounded-3xl border border-slate-100 shadow-xs hover:shadow-md transition-all space-y-4 relative group"
          >
            {/* Header / Avatar */}
            <div className="flex items-center gap-3">
              <img
                src={teacher.photoUrl}
                alt={teacher.nameEn}
                className="w-14 h-14 rounded-2xl object-cover ring-2 ring-indigo-100"
              />
              <div className="flex-1 min-w-0">
                <span className="text-[10px] font-mono font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
                  {teacher.teacherId}
                </span>
                <h3 className="font-bold text-slate-800 text-sm truncate mt-1">{teacher.nameEn}</h3>
                <p className="text-xs text-slate-500 font-khmer truncate">{teacher.nameKh}</p>
              </div>
            </div>

            {/* Subject badge & qualification */}
            <div className="space-y-1.5 pt-2 border-t border-slate-100">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400">{t.teachers.subject}</span>
                <span className="px-2.5 py-0.5 bg-blue-50 text-blue-700 font-bold rounded-full text-xs">
                  {teacher.subject}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">{t.teachers.qualification}</span>
                <span className="font-medium text-slate-700">{teacher.qualification}</span>
              </div>
            </div>

            {/* Contact details */}
            <div className="bg-slate-50 p-3 rounded-2xl space-y-1 text-xs">
              <div className="flex items-center gap-2 text-slate-600">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                <span>{teacher.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <span className="truncate">{teacher.email}</span>
              </div>
            </div>

            {/* Assigned classes tags & action buttons */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <div className="flex flex-wrap gap-1 max-w-[60%]">
                {teacher.assignedClasses.map((cls, idx) => (
                  <span key={idx} className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded-lg text-[10px] font-semibold">
                    {cls}
                  </span>
                ))}
              </div>

              {userRole === 'manager' ? (
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleOpenEditModal(teacher)}
                    className="flex items-center gap-1 px-2 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg text-[11px] font-bold transition"
                    title="Change / Edit Teacher"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    <span>{currentLang === 'kh' ? 'កែប្រែ/ជំនួស' : 'Change/Replace'}</span>
                  </button>
                  <button
                    onClick={() => onDeleteTeacher(teacher.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                    title={t.common.delete}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <span className="text-[10px] text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md font-medium">
                  🔒 {currentLang === 'kh' ? 'មើលប៉ុណ្ណោះ' : 'Read-Only'}
                </span>
              )}
            </div>

          </div>
        ))}
      </div>

      {/* Add / Edit Teacher Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200">
            <h3 className={`text-lg font-bold text-slate-800 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {editingTeacher ? t.teachers.editTeacher : t.teachers.addNewTeacher}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 font-medium mb-1">{t.students.englishName} *</label>
                  <input
                    type="text"
                    required
                    value={formData.nameEn}
                    onChange={(e) => setFormData({ ...formData, nameEn: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                    placeholder="Dr. Chea Naron"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 font-medium mb-1">{t.students.khmerName} *</label>
                  <input
                    type="text"
                    required
                    value={formData.nameKh}
                    onChange={(e) => setFormData({ ...formData, nameKh: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-khmer"
                    placeholder="បណ្ឌិត ជា ណារ៉ុន"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 font-medium mb-1">{t.teachers.subject}</label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                    placeholder="Khmer Literature"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 font-medium mb-1">{t.teachers.qualification}</label>
                  <input
                    type="text"
                    value={formData.qualification}
                    onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                    placeholder="Master Degree"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 font-medium mb-1">{t.common.phone}</label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                    placeholder="012 990 011"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 font-medium mb-1">{t.common.email}</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                    placeholder="teacher@brightedu.edu.kh"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 font-semibold rounded-xl"
                >
                  {t.common.cancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 text-white font-bold rounded-xl shadow-md"
                >
                  {t.common.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
