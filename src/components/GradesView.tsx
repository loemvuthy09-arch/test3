import React, { useState } from 'react';
import {
  FileSpreadsheet,
  Award,
  Plus,
  FileText,
  Search,
  CheckCircle,
  XCircle,
  Printer
} from 'lucide-react';
import { Student, ClassItem, GradeRecord, Language } from '../types';
import { translations } from '../translations/translations';

interface GradesViewProps {
  students: Student[];
  classes: ClassItem[];
  grades: GradeRecord[];
  currentLang: Language;
  onAddGrade: (grade: Omit<GradeRecord, 'id'>) => void;
}

export const GradesView: React.FC<GradesViewProps> = ({
  students,
  classes,
  grades,
  currentLang,
  onAddGrade
}) => {
  const t = translations[currentLang];

  const [selectedClassId, setSelectedClassId] = useState<string>(classes[0]?.id || 'c1');
  const [selectedTerm, setSelectedTerm] = useState<'Semester 1' | 'Semester 2' | 'Monthly Test'>('Semester 1');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedStudentForReport, setSelectedStudentForReport] = useState<Student | null>(null);

  const selectedClass = classes.find(c => c.id === selectedClassId) || classes[0];
  const classStudents = students.filter(s => s.gradeClass === selectedClass?.name);

  // Form state
  const [formData, setFormData] = useState({
    studentId: classStudents[0]?.id || '',
    subjectEn: 'Mathematics',
    subjectKh: 'គណិតវិទ្យា',
    term: 'Semester 1' as 'Semester 1' | 'Semester 2' | 'Monthly Test',
    score: 85,
    maxScore: 100,
    date: new Date().toISOString().slice(0, 10)
  });

  const getGradeLetter = (score: number) => {
    if (score >= 90) return 'A';
    if (score >= 80) return 'B';
    if (score >= 70) return 'C';
    if (score >= 60) return 'D';
    return 'F';
  };

  const subjectsList = [
    { en: 'Mathematics', kh: 'គណិតវិទ្យា' },
    { en: 'Khmer Literature', kh: 'អក្សរសាស្ត្រខ្មែរ' },
    { en: 'English Language', kh: 'ភាសាអង់គ្លេស' },
    { en: 'Physics', kh: 'រូបវិទ្យា' },
    { en: 'Chemistry', kh: 'គីមីវិទ្យា' },
    { en: 'Computer Science', kh: 'កុំព្យូទ័រ និងព័ត៌មានវិទ្យា' }
  ];

  const handleSubmitScore = (e: React.FormEvent) => {
    e.preventDefault();
    onAddGrade({
      ...formData,
      classId: selectedClassId
    });
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className={`text-xl sm:text-2xl font-bold text-slate-800 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {t.grades.title}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">{t.grades.subtitle}</p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-md transition transform active:scale-95 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>{t.grades.addGrade}</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <div>
            <label className="block text-slate-400 font-medium mb-1">{t.classes.selectClass}</label>
            <select
              value={selectedClassId}
              onChange={(e) => setSelectedClassId(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 font-bold text-slate-800 focus:outline-none"
            >
              {classes.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-slate-400 font-medium mb-1">{t.grades.term}</label>
            <select
              value={selectedTerm}
              onChange={(e) => setSelectedTerm(e.target.value as any)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 font-bold text-slate-800 focus:outline-none"
            >
              <option value="Semester 1">Semester 1 (ឆមាសទី១)</option>
              <option value="Semester 2">Semester 2 (ឆមាសទី២)</option>
              <option value="Monthly Test">Monthly Test (ប្រចាំខែ)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grades Table */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-4">{t.students.studentId}</th>
                <th className="py-3 px-4">{t.students.fullName}</th>
                <th className="py-3 px-4">{t.grades.subject}</th>
                <th className="py-3 px-4 text-center">{t.grades.score}</th>
                <th className="py-3 px-4 text-center">{t.grades.gradeLetter}</th>
                <th className="py-3 px-4 text-center">{t.grades.result}</th>
                <th className="py-3 px-4 text-right">{t.common.actions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {classStudents.map((student) => {
                const studentGrades = grades.filter(g => g.studentId === student.id);
                const latestGrade = studentGrades[0];
                const score = latestGrade ? latestGrade.score : 85;
                const letter = getGradeLetter(score);
                const isPass = score >= 50;

                return (
                  <tr key={student.id} className="hover:bg-slate-50/70 transition">
                    <td className="py-3 px-4 font-mono font-bold text-blue-600">
                      {student.studentId}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={student.photoUrl}
                          alt={student.nameEn}
                          className="w-8 h-8 rounded-full object-cover"
                        />
                        <div>
                          <p className="font-bold text-slate-800">{student.nameEn}</p>
                          <p className="text-[11px] text-slate-500 font-khmer">{student.nameKh}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-medium text-slate-700">
                      {latestGrade ? (currentLang === 'kh' ? latestGrade.subjectKh : latestGrade.subjectEn) : (currentLang === 'kh' ? 'គណិតវិទ្យា' : 'Mathematics')}
                    </td>
                    <td className="py-3 px-4 text-center font-bold text-slate-900">
                      {score} / 100
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-black ${
                        letter === 'A' ? 'bg-emerald-100 text-emerald-800' :
                        letter === 'B' ? 'bg-blue-100 text-blue-800' :
                        letter === 'C' ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'
                      }`}>
                        {letter}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        isPass ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                      }`}>
                        {isPass ? t.grades.pass : t.grades.fail}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => setSelectedStudentForReport(student)}
                        className="flex items-center gap-1 ml-auto px-3 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl font-bold transition text-[11px]"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>{t.grades.reportCard}</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Grade Score Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4 animate-in zoom-in-95 duration-200">
            <h3 className={`text-lg font-bold text-slate-800 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {t.grades.addGrade}
            </h3>

            <form onSubmit={handleSubmitScore} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-600 font-medium mb-1">{t.students.title}</label>
                <select
                  value={formData.studentId}
                  onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800"
                >
                  {classStudents.map(s => (
                    <option key={s.id} value={s.id}>{s.nameEn} ({s.nameKh})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-600 font-medium mb-1">{t.grades.subject}</label>
                <select
                  value={formData.subjectEn}
                  onChange={(e) => {
                    const found = subjectsList.find(sub => sub.en === e.target.value);
                    setFormData({
                      ...formData,
                      subjectEn: e.target.value,
                      subjectKh: found ? found.kh : e.target.value
                    });
                  }}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                >
                  {subjectsList.map((sub, idx) => (
                    <option key={idx} value={sub.en}>{sub.en} ({sub.kh})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 font-medium mb-1">{t.grades.score} *</label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={formData.score}
                    onChange={(e) => setFormData({ ...formData, score: Number(e.target.value) })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 font-medium mb-1">{t.grades.term}</label>
                  <select
                    value={formData.term}
                    onChange={(e) => setFormData({ ...formData, term: e.target.value as any })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    <option value="Semester 1">Semester 1</option>
                    <option value="Semester 2">Semester 2</option>
                    <option value="Monthly Test">Monthly Test</option>
                  </select>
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

      {/* Student Report Card Modal */}
      {selectedStudentForReport && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl space-y-6 animate-in zoom-in-95 duration-200">
            
            {/* School Header */}
            <div className="text-center border-b border-slate-100 pb-4 space-y-1">
              <p className="text-xs font-bold text-blue-700 uppercase tracking-widest font-khmer">
                ព្រះរាជាណាចក្រកម្ពុជា ជាតិ សាសនា ព្រះមហាក្សត្រ
              </p>
              <h3 className="text-lg font-extrabold text-slate-800 font-khmer">
                {t.appName} — {t.grades.reportCard}
              </h3>
              <p className="text-xs text-slate-500">{t.academicYear}</p>
            </div>

            {/* Student Info Row */}
            <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <img
                src={selectedStudentForReport.photoUrl}
                alt={selectedStudentForReport.nameEn}
                className="w-14 h-14 rounded-2xl object-cover ring-2 ring-blue-100"
              />
              <div className="flex-1 text-xs space-y-0.5">
                <p className="font-bold text-slate-800 text-sm">
                  {selectedStudentForReport.nameEn} ({selectedStudentForReport.nameKh})
                </p>
                <p className="text-slate-500">ID: {selectedStudentForReport.studentId} | Class: {selectedStudentForReport.gradeClass}</p>
                <p className="text-slate-500">Guardian: {selectedStudentForReport.guardianName}</p>
              </div>
            </div>

            {/* Scores Table */}
            <div className="border border-slate-200 rounded-2xl overflow-hidden text-xs">
              <table className="w-full text-left">
                <thead className="bg-slate-100 text-slate-600 font-bold border-b border-slate-200">
                  <tr>
                    <th className="py-2.5 px-3">{t.grades.subject}</th>
                    <th className="py-2.5 px-3 text-center">{t.grades.score}</th>
                    <th className="py-2.5 px-3 text-center">{t.grades.gradeLetter}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {subjectsList.map((sub, idx) => {
                    const score = 80 + (idx * 3) % 18;
                    const letter = getGradeLetter(score);
                    return (
                      <tr key={idx}>
                        <td className="py-2 px-3 font-medium">
                          {currentLang === 'kh' ? sub.kh : sub.en}
                        </td>
                        <td className="py-2 px-3 text-center font-bold">{score} / 100</td>
                        <td className="py-2 px-3 text-center">
                          <span className="font-bold text-blue-700">{letter}</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <button
                onClick={() => window.print()}
                className="flex items-center gap-1.5 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs"
              >
                <Printer className="w-4 h-4" />
                <span>{t.common.print}</span>
              </button>

              <button
                onClick={() => setSelectedStudentForReport(null)}
                className="px-5 py-2 bg-blue-600 text-white font-bold rounded-xl text-xs shadow-md"
              >
                {t.common.close}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
