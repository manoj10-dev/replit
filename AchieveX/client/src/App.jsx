import { Switch, Route, Redirect } from 'wouter';
import { queryClient } from './lib/queryClient';
import { QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Navbar } from '@/components/Navbar';
import { CursorParticles } from '@/components/CursorParticles';

import Login from '@/pages/Login';
import StudentDashboard from '@/pages/student/Dashboard';
import StudentAssignments from '@/pages/student/Assignments';
import StudentMarks from '@/pages/student/Marks';
import StudentAttendance from '@/pages/student/Attendance';
import StudentProfile from '@/pages/student/Profile';

import TeacherDashboard from '@/pages/teacher/Dashboard';
import TeacherAssignments from '@/pages/teacher/Assignments';
import TeacherMarks from '@/pages/teacher/Marks';
import TeacherAttendance from '@/pages/teacher/Attendance';
import TeacherProfile from '@/pages/teacher/Profile';

function HomeRedirect() {
  const { user } = useAuth();
  
  if (!user) {
    return <Redirect to="/" />;
  }
  
  return <Redirect to={user.role === 'student' ? '/student/dashboard' : '/teacher/dashboard'} />;
}

function Router() {
  return (
    <Switch>
      {/* Login Page */}
      <Route path="/" component={Login} />

      {/* Student Routes */}
      <Route path="/student/dashboard">
        <ProtectedRoute allowedRole="student">
          <Navbar />
          <StudentDashboard />
        </ProtectedRoute>
      </Route>
      <Route path="/student/assignments">
        <ProtectedRoute allowedRole="student">
          <Navbar />
          <StudentAssignments />
        </ProtectedRoute>
      </Route>
      <Route path="/student/marks">
        <ProtectedRoute allowedRole="student">
          <Navbar />
          <StudentMarks />
        </ProtectedRoute>
      </Route>
      <Route path="/student/attendance">
        <ProtectedRoute allowedRole="student">
          <Navbar />
          <StudentAttendance />
        </ProtectedRoute>
      </Route>
      <Route path="/student/profile">
        <ProtectedRoute allowedRole="student">
          <Navbar />
          <StudentProfile />
        </ProtectedRoute>
      </Route>

      {/* Teacher Routes */}
      <Route path="/teacher/dashboard">
        <ProtectedRoute allowedRole="teacher">
          <Navbar />
          <TeacherDashboard />
        </ProtectedRoute>
      </Route>
      <Route path="/teacher/assignments">
        <ProtectedRoute allowedRole="teacher">
          <Navbar />
          <TeacherAssignments />
        </ProtectedRoute>
      </Route>
      <Route path="/teacher/marks">
        <ProtectedRoute allowedRole="teacher">
          <Navbar />
          <TeacherMarks />
        </ProtectedRoute>
      </Route>
      <Route path="/teacher/attendance">
        <ProtectedRoute allowedRole="teacher">
          <Navbar />
          <TeacherAttendance />
        </ProtectedRoute>
      </Route>
      <Route path="/teacher/profile">
        <ProtectedRoute allowedRole="teacher">
          <Navbar />
          <TeacherProfile />
        </ProtectedRoute>
      </Route>

      {/* Fallback */}
      <Route component={HomeRedirect} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <TooltipProvider>
            <CursorParticles />
            <Toaster />
            <Router />
          </TooltipProvider>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
