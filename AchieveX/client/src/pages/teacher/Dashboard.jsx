import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { QuoteOfTheDay } from '@/components/QuoteOfTheDay';
import { Users, BookOpen, TrendingUp, Calendar, ArrowUp, ArrowDown } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

const STUDENTS = [
  { id: '1', name: 'Alex Johnson', rollNumber: 'STU2024001', attendancePercentage: 92, averageGrade: 'A', trend: 'up' },
  { id: '2', name: 'Emma Davis', rollNumber: 'STU2024002', attendancePercentage: 88, averageGrade: 'A', trend: 'up' },
  { id: '3', name: 'Michael Chen', rollNumber: 'STU2024003', attendancePercentage: 95, averageGrade: 'A+', trend: 'up' },
  { id: '4', name: 'Sophia Martinez', rollNumber: 'STU2024004', attendancePercentage: 85, averageGrade: 'B+', trend: 'down' },
  { id: '5', name: 'James Wilson', rollNumber: 'STU2024005', attendancePercentage: 78, averageGrade: 'B', trend: 'up' },
  { id: '6', name: 'Olivia Brown', rollNumber: 'STU2024006', attendancePercentage: 90, averageGrade: 'A', trend: 'up' },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function TeacherDashboard() {
  const { user } = useAuth();

  const getGradeColor = (grade) => {
    if (grade === 'A+' || grade === 'A') return 'bg-green-500';
    if (grade === 'B+' || grade === 'B') return 'bg-blue-500';
    return 'bg-yellow-500';
  };

  const getAttendanceColor = (percentage) => {
    if (percentage >= 90) return 'text-green-500';
    if (percentage >= 75) return 'text-yellow-500';
    return 'text-red-500';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-950 dark:to-blue-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome, {user?.name?.split(' ')[0]}! 👋
          </h1>
          <p className="text-gray-600 dark:text-gray-400">Manage your classes and track student progress</p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {[
            { icon: Users, label: 'Total Students', value: '6', color: 'text-blue-500', bg: 'bg-blue-500/10' },
            { icon: BookOpen, label: 'Active Courses', value: '4', color: 'text-purple-500', bg: 'bg-purple-500/10' },
            { icon: TrendingUp, label: 'Avg. Class Grade', value: 'A-', color: 'text-green-500', bg: 'bg-green-500/10' },
            { icon: Calendar, label: 'Avg. Attendance', value: '88%', color: 'text-orange-500', bg: 'bg-orange-500/10' },
          ].map((stat, idx) => (
            <motion.div key={idx} variants={item}>
              <Card className="p-6 backdrop-blur-sm bg-white/70 dark:bg-gray-900/70 border-gray-200/50 dark:border-gray-700/50 hover-elevate">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Students Table */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Class Overview</h2>
              <Card className="backdrop-blur-sm bg-white/70 dark:bg-gray-900/70 border-gray-200/50 dark:border-gray-700/50 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-100/80 dark:bg-gray-800/80">
                      <tr>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                          Student
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                          Attendance
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                          Avg. Grade
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                          Trend
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                      {STUDENTS.map((student, idx) => (
                        <motion.tr
                          key={student.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.05 + 0.3 }}
                          className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                          data-testid={`row-student-${student.id}`}
                        >
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center gap-3">
                              <Avatar className="w-10 h-10">
                                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-white text-sm">
                                  {student.name.split(' ').map(n => n[0]).join('')}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="text-sm font-medium text-gray-900 dark:text-white">{student.name}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{student.rollNumber}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`text-sm font-semibold ${getAttendanceColor(student.attendancePercentage)}`}>
                              {student.attendancePercentage}%
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <Badge className={`${getGradeColor(student.averageGrade)} text-white`}>
                              {student.averageGrade}
                            </Badge>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {student.trend === 'up' ? (
                              <ArrowUp className="w-5 h-5 text-green-500" />
                            ) : (
                              <ArrowDown className="w-5 h-5 text-red-500" />
                            )}
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <QuoteOfTheDay />
            
            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="p-6 backdrop-blur-sm bg-white/70 dark:bg-gray-900/70 border-gray-200/50 dark:border-gray-700/50">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">This Week</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Assignments Due</span>
                    <Badge className="bg-primary">2</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Pending Grading</span>
                    <Badge className="bg-orange-500">5</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Classes Scheduled</span>
                    <Badge className="bg-green-500">12</Badge>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
