# AchieveX - Next-Generation Student Learning Dashboard

## Overview
AchieveX is a stunning, futuristic web application that provides separate dashboards for students and teachers to manage courses, assignments, marks, and attendance. Built with Vite + React (JavaScript only), it features a beautiful glassmorphism design with neon gradients, micro-interactions, and delightful animations.

**Tagline:** "Track. Learn. Excel."

## Project Architecture

### Tech Stack
- **Frontend:** Vite + React (JavaScript/JSX only, no TypeScript)
- **Styling:** TailwindCSS with custom glassmorphism design
- **Routing:** React Router DOM v6 (via wouter)
- **State Management:** React Context API
- **Animations:** Framer Motion
- **Charts:** Recharts
- **PDF Export:** jsPDF
- **Celebrations:** react-confetti
- **Data Storage:** localStorage for persistence

### Design System
- **Primary Colors:** Electric Blue (#6366f1), Neon Purple (#a855f7)
- **Typography:** Poppins (modern, rounded sans-serif)
- **Theme:** Futuristic glassmorphism with gradient backgrounds
- **Features:** Light/Dark mode toggle, smooth animations, hover effects

## Authentication

### Hardcoded Credentials
- **Student:** student@achievex.com / student123
- **Teacher:** teacher@achievex.com / teacher123

### User Flow
1. Login page validates credentials
2. Redirects to role-specific dashboard (/student/dashboard or /teacher/dashboard)
3. Protected routes prevent unauthorized access
4. Logout clears localStorage and returns to login

## Student Dashboard Features

### My Courses (/student/dashboard)
- Grid of course cards with progress bars
- Course completion percentage
- Upcoming deadlines with countdown
- Glassmorphism card design with gradient accents

### Assignments (/student/assignments)
- List of assignments with status badges (pending, submitted, graded)
- File upload simulation for submissions
- Confetti animation when all assignments completed
- Due date indicators (overdue, due soon, etc.)

### Marks & Reports (/student/marks)
- Subject-wise marks display with grade cards
- Overall percentage and average grade
- **PDF Export** functionality using jsPDF
- Confetti celebration for A/A+ grades
- Circular progress indicators

### Attendance (/student/attendance)
- Monthly attendance graph (Recharts bar chart)
- Overall attendance percentage
- Subject-wise attendance breakdown
- Recent attendance records with status icons

### Profile (/student/profile)
- Editable student information (name, email, roll number)
- Avatar upload with preview
- Profile picture management

## Teacher Dashboard Features

### Class Overview (/teacher/dashboard)
- Student roster with performance stats
- Attendance percentage per student
- Average grade display
- Performance trend indicators (up/down arrows)

### Assignments (/teacher/assignments)
- Create, edit, delete assignments
- Modal dialogs for form interactions
- Assignment cards with submission counts
- Due date management

### Marks Management (/teacher/marks)
- Inline editing of student marks
- Subject-wise marks entry (click to edit)
- **PDF Export** of class marks report
- Auto-calculated averages and grades

### Attendance (/teacher/attendance)
- Mark students present/absent with toggle buttons
- Quick "Mark All Present" action
- Submit attendance with confetti celebration
- Saves to localStorage with date stamping

### Profile (/teacher/profile)
- Editable teacher information
- Avatar upload functionality
- Department information

## Special Features

### Animations & Interactions
- **Page Transitions:** Smooth fade/slide using Framer Motion
- **Hover Effects:** Card lift, glow, scale on interactive elements
- **Loading States:** Shimmer effects and skeleton screens
- **Confetti:** Triggered on achievements (A-grade, assignment completion, attendance submission)
- **Cursor Particles:** Subtle glowing particles following mouse movement

### Easter Eggs & Delight
- Quote of the Day widget (rotates daily)
- Logo pulse animation on hover
- Cursor-following particle effects
- Theme toggle with smooth color transitions
- Success popups with celebratory animations

### Glassmorphism Design
- Semi-transparent backgrounds with backdrop blur
- Subtle border glows
- Gradient accents (blue to purple)
- Responsive to light/dark themes
- Elevated hover states

## File Structure

```
client/
├── src/
│   ├── components/
│   │   ├── ui/              # Shadcn UI components
│   │   ├── Navbar.jsx       # Top navigation bar
│   │   ├── ProtectedRoute.jsx
│   │   ├── QuoteOfTheDay.jsx
│   │   └── CursorParticles.jsx
│   ├── contexts/
│   │   ├── AuthContext.jsx  # Authentication state
│   │   └── ThemeContext.jsx # Dark/light mode
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── student/         # All student pages
│   │   └── teacher/         # All teacher pages
│   ├── hooks/
│   │   └── useWindowSize.js # Window dimensions hook
│   ├── App.jsx              # Main routing configuration
│   ├── main.jsx             # Application entry point
│   └── index.css            # Global styles + design tokens
shared/
└── types.ts                 # TypeScript interfaces for data models
```

## Data Models

### User
- email, password, role (student/teacher), name, rollNumber, profilePicture

### Course
- id, name, code, instructor, progress, totalLessons, completedLessons, nextDeadline, color

### Assignment
- id, title, courseId, courseName, dueDate, status, grade, maxMarks, description, submittedFile

### Mark
- id, studentId, studentName, subject, marks, maxMarks, grade, semester

### AttendanceRecord
- id, studentId, studentName, date, status, subject

## Recent Changes
- **Oct 26, 2024:** Initial implementation with all MVP features
  - Completed student dashboard with all 5 pages
  - Completed teacher dashboard with all 5 pages
  - Implemented authentication with Context API
  - Added PDF export functionality
  - Integrated confetti celebrations
  - Created glassmorphism design system
  - Added dark/light theme toggle
  - Implemented all micro-interactions and animations

## User Preferences
- Clean, futuristic design with neon aesthetics
- No sidebar - top navigation only
- Smooth animations and transitions
- Mobile responsive design
- PDF export functionality for reports
- Celebration effects for achievements

## Running the Project
The project uses a single workflow "Start application" which runs `npm run dev`. This starts both the Vite dev server (frontend) and Express server (backend) on the same port.

After any code changes, the workflow auto-restarts to reflect updates.
