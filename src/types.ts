export type WebsiteTab = 'home' | 'about' | 'academics' | 'admissions' | 'news' | 'contact' | 'portal';

export interface AdmissionApplication {
  id: string;
  studentNameEn: string;
  studentNameKh: string;
  gender: 'Male' | 'Female';
  dob: string;
  gradeApplying: string;
  parentName: string;
  parentPhone: string;
  parentEmail: string;
  submittedDate: string;
  status: 'Pending' | 'Approved' | 'Interview Scheduled' | 'Rejected';
}

export type Language = 'en' | 'kh';

export interface Student {
  id: string;
  studentId: string; // e.g. STU-2026-001
  nameEn: string;
  nameKh: string;
  gender: 'Male' | 'Female';
  dob: string;
  gradeClass: string; // e.g. Grade 10A
  guardianName: string;
  guardianPhone: string;
  address: string;
  email?: string;
  photoUrl: string;
  status: 'Active' | 'On Leave' | 'Graduated';
  enrolledDate: string;
}

export interface Teacher {
  id: string;
  teacherId: string; // e.g. TCH-012
  nameEn: string;
  nameKh: string;
  gender: 'Male' | 'Female';
  subject: string;
  phone: string;
  email: string;
  assignedClasses: string[];
  qualification: string;
  photoUrl: string;
  status: 'Active' | 'On Leave';
}

export interface ClassItem {
  id: string;
  name: string; // e.g. Grade 10A
  roomNumber: string;
  homeroomTeacherEn: string;
  homeroomTeacherKh: string;
  studentCount: number;
  capacity: number;
  gradeLevel: number;
}

export interface ScheduleItem {
  id: string;
  classId: string;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday';
  timeSlot: string; // e.g. 08:00 - 09:00
  subjectEn: string;
  subjectKh: string;
  teacherEn: string;
  teacherKh: string;
  room: string;
}

export type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused';

export interface AttendanceRecord {
  id: string;
  studentId: string;
  classId: string;
  date: string; // YYYY-MM-DD
  status: AttendanceStatus;
  remarks?: string;
}

export interface GradeRecord {
  id: string;
  studentId: string;
  classId: string;
  subjectEn: string;
  subjectKh: string;
  term: 'Semester 1' | 'Semester 2' | 'Monthly Test';
  score: number; // 0 - 100
  maxScore: number;
  date: string;
}

export interface FeePayment {
  id: string;
  receiptNo: string;
  studentId: string;
  studentNameEn: string;
  studentNameKh: string;
  gradeClass: string;
  termDescription: string;
  amountUsd: number;
  amountKhr: number;
  paidAmountUsd: number;
  paymentDate: string;
  status: 'Paid' | 'Partial' | 'Unpaid';
  paymentMethod?: 'ABA Bank' | 'Wing' | 'Cash' | 'ACLEDA';
}

export interface Announcement {
  id: string;
  titleEn: string;
  titleKh: string;
  contentEn: string;
  contentKh: string;
  category: 'General' | 'Exam' | 'Holiday' | 'Event';
  date: string;
  authorEn: string;
  authorKh: string;
  isUrgent?: boolean;
}

export interface NavigationTab {
  id: 'dashboard' | 'students' | 'teachers' | 'classes' | 'attendance' | 'grades' | 'finance' | 'announcements' | 'settings';
  labelEn: string;
  labelKh: string;
  iconName: string;
}
