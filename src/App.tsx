import React, { useState, useEffect } from 'react';
import { Globe, ArrowLeft, LayoutDashboard, Shield, LogOut } from 'lucide-react';
import { Language, WebsiteTab, NavigationTab, Student, Teacher, ClassItem, ScheduleItem, AttendanceRecord, GradeRecord, FeePayment, Announcement } from './types';
import {
  initialStudents,
  initialTeachers,
  initialClasses,
  initialSchedules,
  initialAttendance,
  initialGrades,
  initialFees,
  initialAnnouncements
} from './data/mockData';

// Public Website Components
import { WebsiteHeader } from './components/website/WebsiteHeader';
import { HomeView } from './components/website/HomeView';
import { AboutView } from './components/website/AboutView';
import { AcademicsView } from './components/website/AcademicsView';
import { AdmissionsView } from './components/website/AdmissionsView';
import { NewsEventsView } from './components/website/NewsEventsView';
import { ContactWebsiteView } from './components/website/ContactWebsiteView';
import { WebsiteFooter } from './components/website/WebsiteFooter';

// School Management Portal Components
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { DashboardView } from './components/DashboardView';
import { StudentsView } from './components/StudentsView';
import { TeachersView } from './components/TeachersView';
import { ClassesView } from './components/ClassesView';
import { AttendanceView } from './components/AttendanceView';
import { GradesView } from './components/GradesView';
import { FinanceView } from './components/FinanceView';
import { AnnouncementsView } from './components/AnnouncementsView';
import { SettingsView } from './components/SettingsView';
import { StudentDetailModal } from './components/StudentDetailModal';
import { PortalLoginModal } from './components/PortalLoginModal';

export default function App() {
  // Language State
  const [currentLang, setCurrentLang] = useState<Language>(() => {
    const saved = localStorage.getItem('brightedu_lang');
    return (saved as Language) || 'en';
  });

  // User Authentication State for Portal Access
  const [userRole, setUserRole] = useState<'guest' | 'teacher' | 'manager'>(() => {
    const saved = localStorage.getItem('brightedu_user_role');
    return (saved as 'teacher' | 'manager') || 'guest';
  });

  const [userDisplayName, setUserDisplayName] = useState<string>(() => {
    return localStorage.getItem('brightedu_user_name') || '';
  });

  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  // Active Main View Mode: Website Page or Management Portal
  const [activeWebsiteTab, setActiveWebsiteTab] = useState<WebsiteTab>('home');

  // Navigation tab switcher with Management Portal role protection
  const handleSelectTab = (tab: WebsiteTab) => {
    if (tab === 'portal') {
      if (userRole === 'teacher' || userRole === 'manager') {
        setActiveWebsiteTab('portal');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setIsLoginModalOpen(true);
      }
    } else {
      setActiveWebsiteTab(tab);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleLoginSuccess = (role: 'teacher' | 'manager', label: string) => {
    setUserRole(role);
    setUserDisplayName(label);
    localStorage.setItem('brightedu_user_role', role);
    localStorage.setItem('brightedu_user_name', label);
    setActiveWebsiteTab('portal');
    setIsLoginModalOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    setUserRole('guest');
    setUserDisplayName('');
    localStorage.removeItem('brightedu_user_role');
    localStorage.removeItem('brightedu_user_name');
    setActiveWebsiteTab('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Active Navigation Tab inside Portal
  const [portalTab, setPortalTab] = useState<NavigationTab['id']>('dashboard');

  // Search Query in Portal
  const [searchQuery, setSearchQuery] = useState('');

  // Main Data States with LocalStorage Persistence
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('brightedu_students');
    return saved ? JSON.parse(saved) : initialStudents;
  });

  const [teachers, setTeachers] = useState<Teacher[]>(() => {
    const saved = localStorage.getItem('brightedu_teachers');
    return saved ? JSON.parse(saved) : initialTeachers;
  });

  const [classes, setClasses] = useState<ClassItem[]>(() => {
    const saved = localStorage.getItem('brightedu_classes');
    return saved ? JSON.parse(saved) : initialClasses;
  });

  const [schedules] = useState<ScheduleItem[]>(initialSchedules);

  const [attendance, setAttendance] = useState<AttendanceRecord[]>(() => {
    const saved = localStorage.getItem('brightedu_attendance');
    return saved ? JSON.parse(saved) : initialAttendance;
  });

  const [grades, setGrades] = useState<GradeRecord[]>(() => {
    const saved = localStorage.getItem('brightedu_grades');
    return saved ? JSON.parse(saved) : initialGrades;
  });

  const [fees, setFees] = useState<FeePayment[]>(() => {
    const saved = localStorage.getItem('brightedu_fees');
    return saved ? JSON.parse(saved) : initialFees;
  });

  const [announcements, setAnnouncements] = useState<Announcement[]>(() => {
    const saved = localStorage.getItem('brightedu_announcements');
    return saved ? JSON.parse(saved) : initialAnnouncements;
  });

  // Modal State for Student Detail Profile
  const [selectedStudentForDetail, setSelectedStudentForDetail] = useState<Student | null>(null);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('brightedu_lang', currentLang);
  }, [currentLang]);

  useEffect(() => {
    localStorage.setItem('brightedu_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('brightedu_teachers', JSON.stringify(teachers));
  }, [teachers]);

  useEffect(() => {
    localStorage.setItem('brightedu_classes', JSON.stringify(classes));
  }, [classes]);

  useEffect(() => {
    localStorage.setItem('brightedu_attendance', JSON.stringify(attendance));
  }, [attendance]);

  useEffect(() => {
    localStorage.setItem('brightedu_grades', JSON.stringify(grades));
  }, [grades]);

  useEffect(() => {
    localStorage.setItem('brightedu_fees', JSON.stringify(fees));
  }, [fees]);

  useEffect(() => {
    localStorage.setItem('brightedu_announcements', JSON.stringify(announcements));
  }, [announcements]);

  // Handlers for Students
  const handleAddStudent = (newStudentData: Omit<Student, 'id' | 'studentId' | 'enrolledDate'>) => {
    const newId = `STU-2026-00${students.length + 1}`;
    const newStudent: Student = {
      ...newStudentData,
      id: `s_${Date.now()}`,
      studentId: newId,
      enrolledDate: new Date().toISOString().slice(0, 10)
    };
    setStudents([newStudent, ...students]);
  };

  const handleEditStudent = (updatedStudent: Student) => {
    setStudents(students.map(s => s.id === updatedStudent.id ? updatedStudent : s));
  };

  const handleDeleteStudent = (id: string) => {
    if (window.confirm('Are you sure you want to delete this student record?')) {
      setStudents(students.filter(s => s.id !== id));
    }
  };

  // Handlers for Teachers
  const handleAddTeacher = (newTeacherData: Omit<Teacher, 'id' | 'teacherId'>) => {
    const newId = `TCH-10${teachers.length + 1}`;
    const newTeacher: Teacher = {
      ...newTeacherData,
      id: `t_${Date.now()}`,
      teacherId: newId
    };
    setTeachers([...teachers, newTeacher]);
  };

  const handleEditTeacher = (updatedTeacher: Teacher) => {
    setTeachers(teachers.map(t => t.id === updatedTeacher.id ? updatedTeacher : t));
  };

  const handleDeleteTeacher = (id: string) => {
    if (window.confirm('Are you sure you want to delete this teacher?')) {
      setTeachers(teachers.filter(t => t.id !== id));
    }
  };

  const handleReplaceClassHomeroomTeacher = (classId: string, newTeacherEn: string, newTeacherKh: string) => {
    setClasses(classes.map(c => c.id === classId ? {
      ...c,
      homeroomTeacherEn: newTeacherEn,
      homeroomTeacherKh: newTeacherKh
    } : c));
  };

  // Handlers for Attendance
  const handleSaveAttendance = (records: AttendanceRecord[]) => {
    const recordMap = new Map(attendance.map(r => [`${r.studentId}_${r.date}`, r]));
    records.forEach(r => {
      recordMap.set(`${r.studentId}_${r.date}`, r);
    });
    setAttendance(Array.from(recordMap.values()));
  };

  // Handlers for Grades
  const handleAddGrade = (newGrade: Omit<GradeRecord, 'id'>) => {
    const gradeRecord: GradeRecord = {
      ...newGrade,
      id: `g_${Date.now()}`
    };
    setGrades([gradeRecord, ...grades]);
  };

  // Handlers for Fees
  const handleAddPayment = (newPayment: Omit<FeePayment, 'id' | 'receiptNo'>) => {
    const receiptNo = `REC-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const payment: FeePayment = {
      ...newPayment,
      id: `f_${Date.now()}`,
      receiptNo
    };
    setFees([payment, ...fees]);
  };

  // Handlers for Announcements
  const handleAddAnnouncement = (newA: Omit<Announcement, 'id'>) => {
    const announcement: Announcement = {
      ...newA,
      id: `a_${Date.now()}`
    };
    setAnnouncements([announcement, ...announcements]);
  };

  // Reset to default data
  const handleResetData = () => {
    setStudents(initialStudents);
    setTeachers(initialTeachers);
    setAttendance(initialAttendance);
    setGrades(initialGrades);
    setFees(initialFees);
    setAnnouncements(initialAnnouncements);
    localStorage.clear();
  };

  const urgentAnnouncementsCount = announcements.filter(a => a.isUrgent).length;

  // Render Public School Website vs Management System Portal
  if (activeWebsiteTab !== 'portal') {
    return (
      <div className={`min-h-screen bg-slate-50 text-slate-800 flex flex-col justify-between ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
        <div>
          <WebsiteHeader
            currentTab={activeWebsiteTab}
            onSelectTab={handleSelectTab}
            currentLang={currentLang}
            onLanguageChange={setCurrentLang}
          />

          <main className="px-4 sm:px-6 lg:px-8 pt-6">
            {activeWebsiteTab === 'home' && (
              <HomeView
                currentLang={currentLang}
                announcements={announcements}
                onSelectTab={handleSelectTab}
              />
            )}

            {activeWebsiteTab === 'about' && (
              <AboutView currentLang={currentLang} />
            )}

            {activeWebsiteTab === 'academics' && (
              <AcademicsView currentLang={currentLang} />
            )}

            {activeWebsiteTab === 'admissions' && (
              <AdmissionsView currentLang={currentLang} />
            )}

            {activeWebsiteTab === 'news' && (
              <NewsEventsView currentLang={currentLang} announcements={announcements} />
            )}

            {activeWebsiteTab === 'contact' && (
              <ContactWebsiteView currentLang={currentLang} />
            )}
          </main>
        </div>

        <WebsiteFooter
          currentLang={currentLang}
          onSelectTab={handleSelectTab}
        />

        {/* Management Portal Access Modal */}
        <PortalLoginModal
          isOpen={isLoginModalOpen}
          onClose={() => setIsLoginModalOpen(false)}
          onLoginSuccess={handleLoginSuccess}
          currentLang={currentLang}
        />
      </div>
    );
  }

  // School Management Portal Mode
  return (
    <div className={`flex flex-col min-h-screen bg-slate-50 text-slate-800 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
      
      {/* Top Banner allowing return to public website and showing logged-in role */}
      <div className="bg-slate-900 text-white px-4 py-2 flex items-center justify-between text-xs border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-blue-400" />
          <span className="font-bold">
            {currentLang === 'kh' ? 'ប្រព័ន្ធគ្រប់គ្រងសាលាដុនបូស្កូប៉ោយប៉ែត' : 'Don Bosco Poipet School Management Portal'}
          </span>
          <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${
            userRole === 'manager' ? 'bg-indigo-600 text-white' : 'bg-blue-600 text-white'
          }`}>
            {userRole === 'manager'
              ? (currentLang === 'kh' ? '🛡️ អ្នកគ្រប់គ្រងសាលា' : '🛡️ Manager / Admin')
              : (currentLang === 'kh' ? '👨‍🏫 លោកគ្រូ-អ្នកគ្រូ' : '👨‍🏫 Teacher')}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 px-3 py-1 bg-rose-600 hover:bg-rose-500 text-white font-bold text-[11px] rounded-lg transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{currentLang === 'kh' ? 'ចាកចេញ' : 'Logout'}</span>
          </button>

          <button
            onClick={() => handleSelectTab('home')}
            className="flex items-center gap-1.5 px-3 py-1 bg-slate-800 hover:bg-slate-700 text-white font-bold text-[11px] rounded-lg transition border border-slate-700"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{currentLang === 'kh' ? 'គេហទំព័រសាលា' : 'Public Website'}</span>
          </button>
        </div>
      </div>

      <div className="flex-1 flex min-h-0">
        {/* Sidebar */}
        <Sidebar
          currentTab={portalTab}
          onSelectTab={setPortalTab}
          currentLang={currentLang}
          studentCount={students.length}
          teacherCount={teachers.length}
          urgentAnnouncementsCount={urgentAnnouncementsCount}
          userRole={userRole}
        />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0">
          
          {/* Header */}
          <Header
            currentLang={currentLang}
            onLanguageChange={setCurrentLang}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            unreadAnnouncementsCount={announcements.length}
            userRole={userRole}
            userDisplayName={userDisplayName}
            onLogout={handleLogout}
          />

          {/* View Router inside Portal */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto max-w-7xl w-full mx-auto">
            {portalTab === 'dashboard' && (
              <DashboardView
                students={students}
                teachers={teachers}
                classes={classes}
                fees={fees}
                announcements={announcements}
                currentLang={currentLang}
                onNavigate={setPortalTab}
                onOpenAddStudent={() => setPortalTab('students')}
                onOpenAddPayment={() => setPortalTab('finance')}
              />
            )}

            {portalTab === 'students' && (
              <StudentsView
                students={students}
                classes={classes}
                currentLang={currentLang}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                onSelectStudent={setSelectedStudentForDetail}
                onAddStudent={handleAddStudent}
                onEditStudent={handleEditStudent}
                onDeleteStudent={handleDeleteStudent}
              />
            )}

            {portalTab === 'teachers' && (
              <TeachersView
                teachers={teachers}
                currentLang={currentLang}
                userRole={userRole}
                onAddTeacher={handleAddTeacher}
                onEditTeacher={handleEditTeacher}
                onDeleteTeacher={handleDeleteTeacher}
              />
            )}

            {portalTab === 'classes' && (
              <ClassesView
                classes={classes}
                schedules={schedules}
                teachers={teachers}
                currentLang={currentLang}
                userRole={userRole}
                onReplaceHomeroomTeacher={handleReplaceClassHomeroomTeacher}
              />
            )}

            {portalTab === 'attendance' && (
              <AttendanceView
                students={students}
                classes={classes}
                attendanceRecords={attendance}
                currentLang={currentLang}
                onSaveAttendance={handleSaveAttendance}
              />
            )}

            {portalTab === 'grades' && (
              <GradesView
                students={students}
                classes={classes}
                grades={grades}
                currentLang={currentLang}
                onAddGrade={handleAddGrade}
              />
            )}

            {portalTab === 'finance' && (
              <FinanceView
                fees={fees}
                students={students}
                currentLang={currentLang}
                onAddPayment={handleAddPayment}
              />
            )}

            {portalTab === 'announcements' && (
              <AnnouncementsView
                announcements={announcements}
                currentLang={currentLang}
                onAddAnnouncement={handleAddAnnouncement}
              />
            )}

            {portalTab === 'settings' && (
              <SettingsView
                currentLang={currentLang}
                onLanguageChange={setCurrentLang}
                onResetData={handleResetData}
              />
            )}
          </main>
        </div>
      </div>

      {/* Student Profile Detail Drawer/Modal */}
      {selectedStudentForDetail && (
        <StudentDetailModal
          student={selectedStudentForDetail}
          attendance={attendance}
          grades={grades}
          fees={fees}
          currentLang={currentLang}
          onClose={() => setSelectedStudentForDetail(null)}
        />
      )}

    </div>
  );
}
