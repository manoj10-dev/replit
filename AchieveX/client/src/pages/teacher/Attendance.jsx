import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { CheckCircle, XCircle, Save } from 'lucide-react';
import Confetti from 'react-confetti';
import { useWindowSize } from '@/hooks/useWindowSize';
import { useToast } from '@/hooks/use-toast';
import { teacherAttendanceStorage } from '@/lib/storage';

export default function TeacherAttendance() {
  const [attendance, setAttendance] = useState([]);
  
  useEffect(() => {
    setAttendance(teacherAttendanceStorage.get());
  }, []);
  const [showConfetti, setShowConfetti] = useState(false);
  const { width, height } = useWindowSize();
  const { toast } = useToast();

  const toggleAttendance = (id) => {
    const updated = attendance.map(student =>
      student.id === id ? { ...student, present: !student.present } : student
    );
    setAttendance(updated);
    teacherAttendanceStorage.set(updated);
  };

  const handleSubmit = () => {
    const presentCount = attendance.filter(s => s.present).length;
    const totalCount = attendance.length;
    
    teacherAttendanceStorage.set(attendance);
    localStorage.setItem('attendance_' + new Date().toDateString(), JSON.stringify(attendance));
    
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 5000);
    
    toast({
      title: 'Attendance Submitted! 🎉',
      description: `${presentCount}/${totalCount} students present today.`,
    });
  };

  const markAllPresent = () => {
    const updated = attendance.map(s => ({ ...s, present: true }));
    setAttendance(updated);
    teacherAttendanceStorage.set(updated);
  };

  const presentCount = attendance.filter(s => s.present).length;
  const absentCount = attendance.length - presentCount;
  const attendancePercentage = ((presentCount / attendance.length) * 100).toFixed(0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-950 dark:to-blue-950">
      {showConfetti && <Confetti width={width} height={height} recycle={false} numberOfPieces={500} />}
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">Attendance</h1>
          <p className="text-gray-600 dark:text-gray-400">Mark student attendance for today</p>
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </motion.div>

        {/* Summary Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
        >
          <Card className="p-6 backdrop-blur-sm bg-white/70 dark:bg-gray-900/70 border-gray-200/50 dark:border-gray-700/50">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Students</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{attendance.length}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 backdrop-blur-sm bg-white/70 dark:bg-gray-900/70 border-gray-200/50 dark:border-gray-700/50">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Present</p>
                <p className="text-2xl font-bold text-green-500">{presentCount}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 backdrop-blur-sm bg-white/70 dark:bg-gray-900/70 border-gray-200/50 dark:border-gray-700/50">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center">
                <XCircle className="w-6 h-6 text-red-500" />
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Absent</p>
                <p className="text-2xl font-bold text-red-500">{absentCount}</p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Attendance List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-6 backdrop-blur-sm bg-white/70 dark:bg-gray-900/70 border-gray-200/50 dark:border-gray-700/50">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Student Roster</h2>
              <Button
                variant="outline"
                onClick={markAllPresent}
                data-testid="button-mark-all-present"
                className="hover-elevate"
              >
                Mark All Present
              </Button>
            </div>

            <div className="space-y-3">
              {attendance.map((student, idx) => (
                <motion.div
                  key={student.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 + 0.3 }}
                  className={`flex items-center justify-between p-4 rounded-lg border transition-all ${
                    student.present
                      ? 'bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800'
                      : 'bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-800'
                  }`}
                  data-testid={`row-student-${student.id}`}
                >
                  <div className="flex items-center gap-4">
                    <Avatar className="w-12 h-12">
                      <AvatarFallback className={`${
                        student.present
                          ? 'bg-gradient-to-br from-green-500 to-emerald-500'
                          : 'bg-gradient-to-br from-red-500 to-pink-500'
                      } text-white`}>
                        {student.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{student.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{student.rollNumber}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Badge className={`${
                      student.present
                        ? 'bg-green-500'
                        : 'bg-red-500'
                    } text-white`}>
                      {student.present ? 'Present' : 'Absent'}
                    </Badge>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => toggleAttendance(student.id)}
                      data-testid={`button-toggle-${student.id}`}
                      className={`hover-elevate ${
                        student.present
                          ? 'border-red-300 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30'
                          : 'border-green-300 text-green-600 hover:bg-green-50 dark:hover:bg-green-950/30'
                      }`}
                    >
                      {student.present ? 'Mark Absent' : 'Mark Present'}
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700 flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Today's Attendance</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{attendancePercentage}%</p>
              </div>
              <Button
                onClick={handleSubmit}
                data-testid="button-submit-attendance"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg"
              >
                <Save className="w-4 h-4 mr-2" />
                Submit Attendance
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
