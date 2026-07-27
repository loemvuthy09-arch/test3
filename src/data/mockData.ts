import { Student, Teacher, ClassItem, ScheduleItem, AttendanceRecord, GradeRecord, FeePayment, Announcement } from '../types';

export const initialStudents: Student[] = [
  {
    id: 's1',
    studentId: 'STU-2026-001',
    nameEn: 'Sokha Chan',
    nameKh: 'ចាន់ សុខា',
    gender: 'Female',
    dob: '2008-05-14',
    gradeClass: 'Grade 10A',
    guardianName: 'Chan Sambath',
    guardianPhone: '012 889 911',
    address: 'Poipet City, Sangkat Poipet',
    email: 'sokha.chan@student.donboscopoipet.org',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    status: 'Active',
    enrolledDate: '2024-09-01'
  },
  {
    id: 's2',
    studentId: 'STU-2026-002',
    nameEn: 'Vuthy Keo',
    nameKh: 'កែវ វុទ្ធី',
    gender: 'Male',
    dob: '2008-11-20',
    gradeClass: 'Grade 10A',
    guardianName: 'Keo Sophea',
    guardianPhone: '097 554 321',
    address: 'Poipet, Palilai 1 Village',
    email: 'vuthy.keo@student.donboscopoipet.org',
    photoUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    status: 'Active',
    enrolledDate: '2024-09-01'
  },
  {
    id: 's3',
    studentId: 'STU-2026-003',
    nameEn: 'Bopha Heng',
    nameKh: 'ហេង បុប្ផា',
    gender: 'Female',
    dob: '2007-03-08',
    gradeClass: 'Grade 11B',
    guardianName: 'Heng Sovann',
    guardianPhone: '088 776 543',
    address: 'Poipet, Kbal Spean Village',
    email: 'bopha.heng@student.donboscopoipet.org',
    photoUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    status: 'Active',
    enrolledDate: '2023-09-01'
  },
  {
    id: 's4',
    studentId: 'STU-2026-004',
    nameEn: 'Dara Ros',
    nameKh: 'រស់ ដារ៉ា',
    gender: 'Male',
    dob: '2007-08-12',
    gradeClass: 'Grade 11B',
    guardianName: 'Ros Naron',
    guardianPhone: '016 443 210',
    address: 'Banteay Meanchey, Poipet',
    email: 'dara.ros@student.donboscopoipet.org',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    status: 'Active',
    enrolledDate: '2023-09-01'
  },
  {
    id: 's5',
    studentId: 'STU-2026-005',
    nameEn: 'Sinet Tep',
    nameKh: 'ទេព ស៊ីណែត',
    gender: 'Female',
    dob: '2006-12-01',
    gradeClass: 'Grade 12A',
    guardianName: 'Tep Rithy',
    guardianPhone: '012 334 556',
    address: 'Poipet City, Sangkat Nimitt',
    email: 'sinet.tep@student.donboscopoipet.org',
    photoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    status: 'Active',
    enrolledDate: '2022-09-01'
  },
  {
    id: 's6',
    studentId: 'STU-2026-006',
    nameEn: 'Mony Lim',
    nameKh: 'លឹម មុនី',
    gender: 'Male',
    dob: '2006-04-18',
    gradeClass: 'Grade 12A',
    guardianName: 'Lim Chhay',
    guardianPhone: '092 112 233',
    address: 'Poipet, Sangkat Phsar Kandal',
    email: 'mony.lim@student.donboscopoipet.org',
    photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    status: 'Active',
    enrolledDate: '2022-09-01'
  }
];

export const initialTeachers: Teacher[] = [
  {
    id: 't1',
    teacherId: 'TCH-101',
    nameEn: 'Dr. Chea Naron',
    nameKh: 'បណ្ឌិត ជា ណារ៉ុន',
    gender: 'Male',
    subject: 'Khmer Literature',
    phone: '012 990 011',
    email: 'chea.naron@donboscopoipet.org',
    assignedClasses: ['Grade 10A', 'Grade 11B', 'Grade 12A'],
    qualification: 'Master in Khmer Literature',
    photoUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80',
    status: 'Active'
  },
  {
    id: 't2',
    teacherId: 'TCH-102',
    nameEn: 'Ms. Sophea Pich',
    nameKh: 'អ្នកគ្រូ ពេជ្រ សុភី',
    gender: 'Female',
    subject: 'Mathematics',
    phone: '015 882 233',
    email: 'sophea.pich@donboscopoipet.org',
    assignedClasses: ['Grade 10A', 'Grade 12A'],
    qualification: 'B.Ed. Mathematics',
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    status: 'Active'
  },
  {
    id: 't3',
    teacherId: 'TCH-103',
    nameEn: 'Mr. David Smith',
    nameKh: 'លោកគ្រូ ដេវីដ ស្ម៊ីត',
    gender: 'Male',
    subject: 'English Language',
    phone: '096 445 566',
    email: 'david.smith@donboscopoipet.org',
    assignedClasses: ['Grade 10A', 'Grade 11B', 'Grade 12A'],
    qualification: 'BA TESOL',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    status: 'Active'
  },
  {
    id: 't4',
    teacherId: 'TCH-104',
    nameEn: 'Mrs. Leakhena Chhun',
    nameKh: 'អ្នកគ្រូ ឈុន លក្ខិណា',
    gender: 'Female',
    subject: 'Physics & Chemistry',
    phone: '089 778 899',
    email: 'leakhena.chhun@donboscopoipet.org',
    assignedClasses: ['Grade 11B', 'Grade 12A'],
    qualification: 'M.Sc. Physics',
    photoUrl: 'https://images.unsplash.com/photo-1580894732413-a923631a7072?w=150&auto=format&fit=crop&q=80',
    status: 'Active'
  }
];

export const initialClasses: ClassItem[] = [
  {
    id: 'c1',
    name: 'Grade 10A',
    roomNumber: 'Building A - Room 201',
    homeroomTeacherEn: 'Ms. Sophea Pich',
    homeroomTeacherKh: 'អ្នកគ្រូ ពេជ្រ សុភី',
    studentCount: 32,
    capacity: 35,
    gradeLevel: 10
  },
  {
    id: 'c2',
    name: 'Grade 11B',
    roomNumber: 'Building B - Room 104',
    homeroomTeacherEn: 'Dr. Chea Naron',
    homeroomTeacherKh: 'បណ្ឌិត ជា ណារ៉ុន',
    studentCount: 28,
    capacity: 35,
    gradeLevel: 11
  },
  {
    id: 'c3',
    name: 'Grade 12A',
    roomNumber: 'Building A - Room 302',
    homeroomTeacherEn: 'Mrs. Leakhena Chhun',
    homeroomTeacherKh: 'អ្នកគ្រូ ឈុន លក្ខិណា',
    studentCount: 30,
    capacity: 35,
    gradeLevel: 12
  }
];

export const initialSchedules: ScheduleItem[] = [
  {
    id: 'sch1',
    classId: 'c1',
    day: 'Monday',
    timeSlot: '07:30 - 08:30',
    subjectEn: 'Khmer Literature',
    subjectKh: 'អក្សរសាស្ត្រខ្មែរ',
    teacherEn: 'Dr. Chea Naron',
    teacherKh: 'បណ្ឌិត ជា ណារ៉ុន',
    room: 'A-201'
  },
  {
    id: 'sch2',
    classId: 'c1',
    day: 'Monday',
    timeSlot: '08:30 - 09:30',
    subjectEn: 'Mathematics',
    subjectKh: 'គណិតវិទ្យា',
    teacherEn: 'Ms. Sophea Pich',
    teacherKh: 'អ្នកគ្រូ ពេជ្រ សុភី',
    room: 'A-201'
  },
  {
    id: 'sch3',
    classId: 'c1',
    day: 'Monday',
    timeSlot: '10:00 - 11:00',
    subjectEn: 'English Language',
    subjectKh: 'ភាសាអង់គ្លេស',
    teacherEn: 'Mr. David Smith',
    teacherKh: 'លោកគ្រូ ដេវីដ ស្ម៊ីត',
    room: 'A-201'
  },
  {
    id: 'sch4',
    classId: 'c1',
    day: 'Tuesday',
    timeSlot: '07:30 - 08:30',
    subjectEn: 'Physics',
    subjectKh: 'រូបវិទ្យា',
    teacherEn: 'Mrs. Leakhena Chhun',
    teacherKh: 'អ្នកគ្រូ ឈុន លក្ខិណា',
    room: 'Lab 1'
  },
  {
    id: 'sch5',
    classId: 'c1',
    day: 'Wednesday',
    timeSlot: '08:30 - 09:30',
    subjectEn: 'Computer Science',
    subjectKh: 'កុំព្យូទ័រ និងព័ត៌មានវិទ្យា',
    teacherEn: 'Mr. Heng Bora',
    teacherKh: 'លោកគ្រូ ហេង បូរ៉ា',
    room: 'IT Lab 2'
  }
];

export const initialAttendance: AttendanceRecord[] = [
  { id: 'att1', studentId: 's1', classId: 'c1', date: '2026-07-27', status: 'present' },
  { id: 'att2', studentId: 's2', classId: 'c1', date: '2026-07-27', status: 'present' },
  { id: 'att3', studentId: 's3', classId: 'c2', date: '2026-07-27', status: 'late', remarks: 'Arrived 15 mins late' },
  { id: 'att4', studentId: 's4', classId: 'c2', date: '2026-07-27', status: 'excused', remarks: 'Sick note provided' },
  { id: 'att5', studentId: 's5', classId: 'c3', date: '2026-07-27', status: 'present' },
  { id: 'att6', studentId: 's6', classId: 'c3', date: '2026-07-27', status: 'absent' }
];

export const initialGrades: GradeRecord[] = [
  { id: 'g1', studentId: 's1', classId: 'c1', subjectEn: 'Mathematics', subjectKh: 'គណិតវិទ្យា', term: 'Semester 1', score: 92, maxScore: 100, date: '2026-06-15' },
  { id: 'g2', studentId: 's1', classId: 'c1', subjectEn: 'Khmer Literature', subjectKh: 'អក្សរសាស្ត្រខ្មែរ', term: 'Semester 1', score: 88, maxScore: 100, date: '2026-06-15' },
  { id: 'g3', studentId: 's1', classId: 'c1', subjectEn: 'English Language', subjectKh: 'ភាសាអង់គ្លេស', term: 'Semester 1', score: 95, maxScore: 100, date: '2026-06-15' },
  { id: 'g4', studentId: 's2', classId: 'c1', subjectEn: 'Mathematics', subjectKh: 'គណិតវិទ្យា', term: 'Semester 1', score: 76, maxScore: 100, date: '2026-06-15' },
  { id: 'g5', studentId: 's3', classId: 'c2', subjectEn: 'Physics', subjectKh: 'រូបវិទ្យា', term: 'Semester 1', score: 84, maxScore: 100, date: '2026-06-15' },
  { id: 'g6', studentId: 's5', classId: 'c3', subjectEn: 'Chemistry', subjectKh: 'គីមីវិទ្យា', term: 'Semester 1', score: 90, maxScore: 100, date: '2026-06-15' },
];

export const initialFees: FeePayment[] = [
  {
    id: 'f1',
    receiptNo: 'REC-2026-8801',
    studentId: 's1',
    studentNameEn: 'Sokha Chan',
    studentNameKh: 'ចាន់ សុខា',
    gradeClass: 'Grade 10A',
    termDescription: 'Semester 1 Tuition Fee',
    amountUsd: 450,
    amountKhr: 1845000,
    paidAmountUsd: 450,
    paymentDate: '2026-07-10',
    status: 'Paid',
    paymentMethod: 'ABA Bank'
  },
  {
    id: 'f2',
    receiptNo: 'REC-2026-8802',
    studentId: 's2',
    studentNameEn: 'Vuthy Keo',
    studentNameKh: 'កែវ វុទ្ធី',
    gradeClass: 'Grade 10A',
    termDescription: 'Semester 1 Tuition Fee',
    amountUsd: 450,
    amountKhr: 1845000,
    paidAmountUsd: 250,
    paymentDate: '2026-07-12',
    status: 'Partial',
    paymentMethod: 'Cash'
  },
  {
    id: 'f3',
    receiptNo: 'REC-2026-8803',
    studentId: 's3',
    studentNameEn: 'Bopha Heng',
    studentNameKh: 'ហេង បុប្ផា',
    gradeClass: 'Grade 11B',
    termDescription: 'Semester 1 Tuition Fee',
    amountUsd: 500,
    amountKhr: 2050000,
    paidAmountUsd: 500,
    paymentDate: '2026-07-05',
    status: 'Paid',
    paymentMethod: 'Wing'
  },
  {
    id: 'f4',
    receiptNo: 'REC-2026-8804',
    studentId: 's4',
    studentNameEn: 'Dara Ros',
    studentNameKh: 'រស់ ដារ៉ា',
    gradeClass: 'Grade 11B',
    termDescription: 'Semester 1 Tuition Fee',
    amountUsd: 500,
    amountKhr: 2050000,
    paidAmountUsd: 0,
    paymentDate: '2026-07-27',
    status: 'Unpaid',
    paymentMethod: 'Cash'
  }
];

export const initialAnnouncements: Announcement[] = [
  {
    id: 'a1',
    titleEn: 'Parent-Teacher Conference Notice',
    titleKh: 'ការអញ្ជើញចូលរួមប្រជុំអាណាព្យាបាលសិស្ស',
    contentEn: 'The school cordially invites all parents and guardians to the S1 Academic Progress Conference on Saturday at 8:30 AM in the Main Auditorium.',
    contentKh: 'សាលារៀនសូមគោរពអញ្ជើញអាណាព្យាបាលសិស្សទាំងអស់ចូលរួមក្នុងកិច្ចប្រជុំពិភាក្សាអំពីលទ្ធផលសិក្សារបស់សិស្សប្រចាំឆមាសទី១ នៅថ្ងៃសៅរ៍ វេលាម៉ោង ៨:៣០ ព្រឹក នៅសាលប្រជុំធំ។',
    category: 'Event',
    date: '2026-07-25',
    authorEn: 'School Administration',
    authorKh: 'គណៈគ្រប់គ្រងសាលា',
    isUrgent: true
  },
  {
    id: 'a2',
    titleEn: 'Upcoming Mid-Term Examinations',
    titleKh: 'ការប្រឡងពាក់កណ្តាលឆមាសដែលនឹងមកដល់',
    contentEn: 'Mid-term examinations for Grade 10 to 12 will commence from August 10th to 15th. Students are requested to collect exam passes.',
    contentKh: 'ការប្រឡងពាក់កណ្តាលឆមាសសម្រាប់សិស្សថ្នាក់ទី១០ ដល់ទី១២ នឹងប្រព្រឹត្តទៅចាប់ពីថ្ងៃទី១០ ដល់ ថ្ងៃទី១៥ ខែសីហា។ សូមសិស្សទាំងអស់មកទទួលប័ណ្ណប្រឡង។',
    category: 'Exam',
    date: '2026-07-20',
    authorEn: 'Academic Office',
    authorKh: 'ការិយាល័យសិក្សាធិការ',
    isUrgent: false
  },
  {
    id: 'a3',
    titleEn: 'Pchum Ben Festival Holiday Announcement',
    titleKh: 'ការជូនដំណឹងស្តីពីការឈប់សម្រាកពិធីបុណ្យភ្ជុំបិណ្ឌ',
    contentEn: 'The school will be closed in observance of Pchum Ben Festival. Regular classes resume after the holiday.',
    contentKh: 'សាលារៀននឹងត្រូវផ្អាកការសិក្សាជាបណ្តោះអាសន្នក្នុងឱកាសពិធីបុណ្យភ្ជុំបិណ្ឌប្រពៃណីជាតិ។ ការសិក្សានឹងចាប់ផ្តើមឡើងវិញក្រោយថ្ងៃឈប់សម្រាក។',
    category: 'Holiday',
    date: '2026-07-15',
    authorEn: 'General Management',
    authorKh: 'នាយកដ្ឋានរដ្ឋបាល',
    isUrgent: false
  }
];
