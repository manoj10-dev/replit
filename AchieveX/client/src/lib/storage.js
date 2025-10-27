// Centralized localStorage utilities for AchieveX

// Storage keys
const KEYS = {
  COURSES: 'achievex_courses',
  ASSIGNMENTS: 'achievex_assignments',
  MARKS: 'achievex_marks',
  ATTENDANCE: 'achievex_attendance',
  STUDENT_ATTENDANCE: 'achievex_student_attendance',
};

// Default data
const DEFAULT_COURSES = [
  {
    id: '1',
    name: 'Advanced Mathematics',
    code: 'MATH301',
    instructor: 'Dr. Smith',
    progress: 75,
    totalLessons: 40,
    completedLessons: 30,
    nextDeadline: '2025-11-02',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: '2',
    name: 'Data Structures',
    code: 'CS202',
    instructor: 'Prof. Johnson',
    progress: 60,
    totalLessons: 35,
    completedLessons: 21,
    nextDeadline: '2025-10-30',
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: '3',
    name: 'Physics Lab',
    code: 'PHY201',
    instructor: 'Dr. Williams',
    progress: 85,
    totalLessons: 30,
    completedLessons: 25,
    nextDeadline: '2025-11-05',
    color: 'from-green-500 to-emerald-500'
  },
  {
    id: '4',
    name: 'English Literature',
    code: 'ENG101',
    instructor: 'Ms. Davis',
    progress: 90,
    totalLessons: 25,
    completedLessons: 22,
    nextDeadline: '2025-11-01',
    color: 'from-orange-500 to-red-500'
  },
];

const DEFAULT_ASSIGNMENTS = [
  {
    id: '1',
    title: 'Calculus Problem Set 5',
    courseName: 'Advanced Mathematics',
    courseId: '1',
    dueDate: '2025-11-02',
    status: 'pending',
    maxMarks: 100,
    description: 'Complete exercises 1-15 from Chapter 8',
    submissions: 4
  },
  {
    id: '2',
    title: 'Binary Search Tree Implementation',
    courseName: 'Data Structures',
    courseId: '2',
    dueDate: '2025-10-30',
    status: 'submitted',
    maxMarks: 50,
    description: 'Implement BST with insert, delete, and search operations',
    submittedFile: 'bst_implementation.cpp',
    submissions: 5
  },
  {
    id: '3',
    title: 'Lab Report - Electromagnetic Induction',
    courseName: 'Physics Lab',
    courseId: '3',
    dueDate: '2025-11-05',
    status: 'graded',
    grade: 'A',
    maxMarks: 30,
    description: 'Write a comprehensive lab report on the electromagnetic induction experiment',
    submissions: 3
  },
  {
    id: '4',
    title: 'Essay on Shakespeare',
    courseName: 'English Literature',
    courseId: '4',
    dueDate: '2025-11-01',
    status: 'pending',
    maxMarks: 40,
    description: 'Write a 2000-word essay analyzing themes in Hamlet'
  },
];

const DEFAULT_MARKS = [
  { id: '1', subject: 'Advanced Mathematics', marks: 92, maxMarks: 100, grade: 'A+', semester: 'Fall 2024' },
  { id: '2', subject: 'Data Structures', marks: 85, maxMarks: 100, grade: 'A', semester: 'Fall 2024' },
  { id: '3', subject: 'Physics Lab', marks: 88, maxMarks: 100, grade: 'A', semester: 'Fall 2024' },
  { id: '4', subject: 'English Literature', marks: 95, maxMarks: 100, grade: 'A+', semester: 'Fall 2024' },
];

const DEFAULT_STUDENT_ATTENDANCE = [
  { id: '1', subject: 'Advanced Mathematics', present: 18, total: 20, percentage: 90, color: 'from-blue-500 to-cyan-500' },
  { id: '2', subject: 'Data Structures', present: 17, total: 20, percentage: 85, color: 'from-purple-500 to-pink-500' },
  { id: '3', subject: 'Physics Lab', present: 19, total: 20, percentage: 95, color: 'from-green-500 to-emerald-500' },
  { id: '4', subject: 'English Literature', present: 20, total: 20, percentage: 100, color: 'from-orange-500 to-red-500' },
];

const DEFAULT_TEACHER_ATTENDANCE = [
  { id: '1', name: 'Alex Johnson', rollNumber: 'STU2024001', present: true },
  { id: '2', name: 'Emma Davis', rollNumber: 'STU2024002', present: true },
  { id: '3', name: 'Michael Chen', rollNumber: 'STU2024003', present: true },
  { id: '4', name: 'Sophia Martinez', rollNumber: 'STU2024004', present: false },
  { id: '5', name: 'James Wilson', rollNumber: 'STU2024005', present: true },
  { id: '6', name: 'Olivia Brown', rollNumber: 'STU2024006', present: true },
];

const DEFAULT_TEACHER_MARKS = [
  { studentId: '1', studentName: 'Alex Johnson', rollNumber: 'STU2024001', mathematics: 92, dataStructures: 85, physics: 88, english: 95 },
  { studentId: '2', studentName: 'Emma Davis', rollNumber: 'STU2024002', mathematics: 88, dataStructures: 90, physics: 85, english: 92 },
  { studentId: '3', studentName: 'Michael Chen', rollNumber: 'STU2024003', mathematics: 95, dataStructures: 98, physics: 92, english: 90 },
  { studentId: '4', studentName: 'Sophia Martinez', rollNumber: 'STU2024004', mathematics: 82, dataStructures: 78, physics: 80, english: 85 },
  { studentId: '5', studentName: 'James Wilson', rollNumber: 'STU2024005', mathematics: 75, dataStructures: 72, physics: 78, english: 80 },
  { studentId: '6', studentName: 'Olivia Brown', rollNumber: 'STU2024006', mathematics: 90, dataStructures: 88, physics: 92, english: 89 },
];

// Generic storage functions
export const storage = {
  // Get data from localStorage or return default
  get(key, defaultValue) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error(`Error reading ${key} from localStorage:`, error);
      return defaultValue;
    }
  },

  // Save data to localStorage
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error writing ${key} to localStorage:`, error);
    }
  },

  // Remove data from localStorage
  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing ${key} from localStorage:`, error);
    }
  },

  // Clear all app data
  clearAll() {
    Object.values(KEYS).forEach(key => {
      this.remove(key);
    });
  }
};

// Specific data accessors
export const courseStorage = {
  get: () => storage.get(KEYS.COURSES, DEFAULT_COURSES),
  set: (courses) => storage.set(KEYS.COURSES, courses),
};

export const assignmentStorage = {
  get: () => storage.get(KEYS.ASSIGNMENTS, DEFAULT_ASSIGNMENTS),
  set: (assignments) => storage.set(KEYS.ASSIGNMENTS, assignments),
  update: (id, updates) => {
    const assignments = assignmentStorage.get();
    const updated = assignments.map(a => a.id === id ? { ...a, ...updates } : a);
    assignmentStorage.set(updated);
    return updated;
  },
  add: (assignment) => {
    const assignments = assignmentStorage.get();
    const newAssignment = { 
      ...assignment, 
      id: assignment.id || String(Date.now())
    };
    const updated = [...assignments, newAssignment];
    assignmentStorage.set(updated);
    return updated;
  },
  delete: (id) => {
    const assignments = assignmentStorage.get();
    const updated = assignments.filter(a => a.id !== id);
    assignmentStorage.set(updated);
    return updated;
  }
};

export const markStorage = {
  get: () => storage.get(KEYS.MARKS, DEFAULT_MARKS),
  set: (marks) => storage.set(KEYS.MARKS, marks),
};

export const studentAttendanceStorage = {
  get: () => storage.get(KEYS.STUDENT_ATTENDANCE, DEFAULT_STUDENT_ATTENDANCE),
  set: (attendance) => storage.set(KEYS.STUDENT_ATTENDANCE, attendance),
};

export const teacherAttendanceStorage = {
  get: () => storage.get(KEYS.ATTENDANCE, DEFAULT_TEACHER_ATTENDANCE),
  set: (attendance) => storage.set(KEYS.ATTENDANCE, attendance),
};

export const teacherMarkStorage = {
  get: () => storage.get('achievex_teacher_marks', DEFAULT_TEACHER_MARKS),
  set: (marks) => storage.set('achievex_teacher_marks', marks),
};
