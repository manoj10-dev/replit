// AchieveX Data Models - TypeScript Interfaces for Student Learning Dashboard

export interface User {
  email: string;
  password: string;
  role: 'student' | 'teacher';
  name: string;
  rollNumber?: string;
  profilePicture?: string;
}

export interface Course {
  id: string;
  name: string;
  code: string;
  instructor: string;
  progress: number;
  totalLessons: number;
  completedLessons: number;
  nextDeadline?: string;
  color: string;
}

export interface Assignment {
  id: string;
  title: string;
  courseId: string;
  courseName: string;
  dueDate: string;
  status: 'pending' | 'submitted' | 'graded';
  grade?: string;
  maxMarks: number;
  description: string;
  submittedFile?: string;
}

export interface Mark {
  id: string;
  studentId: string;
  studentName: string;
  subject: string;
  marks: number;
  maxMarks: number;
  grade: string;
  semester: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  date: string;
  status: 'present' | 'absent';
  subject: string;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  rollNumber: string;
  profilePicture?: string;
  attendancePercentage: number;
  averageGrade: string;
}

export interface QuoteData {
  quote: string;
  author: string;
}
