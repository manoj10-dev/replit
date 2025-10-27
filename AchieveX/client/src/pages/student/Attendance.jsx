import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, TrendingUp, CheckCircle, XCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { studentAttendanceStorage } from '@/lib/storage';

const ATTENDANCE_DATA = [
  { month: 'Aug', percentage: 92, present: 23, total: 25 },
  { month: 'Sep', percentage: 88, present: 22, total: 25 },
  { month: 'Oct', percentage: 95, present: 19, total: 20 },
  { month: 'Nov', percentage: 90, present: 9, total: 10 },
];

const RECENT_RECORDS = [
  { date: '2025-10-25', subject: 'Advanced Mathematics', status: 'present' },
  { date: '2025-10-24', subject: 'Data Structures', status: 'present' },
  { date: '2025-10-23', subject: 'Physics Lab', status: 'absent' },
  { date: '2025-10-22', subject: 'English Literature', status: 'present' },
  { date: '2025-10-21', subject: 'Advanced Mathematics', status: 'present' },
];

export default function StudentAttendance() {
  const [SUBJECT_ATTENDANCE, setSubjectAttendance] = useState([]);

  useEffect(() => {
    setSubjectAttendance(studentAttendanceStorage.get());
  }, []);

  const overallPresent = SUBJECT_ATTENDANCE.reduce((sum, s) => sum + s.present, 0);
  const overallTotal = SUBJECT_ATTENDANCE.reduce((sum, s) => sum + s.total, 0);
  const overallPercentage = ((overallPresent / overallTotal) * 100).toFixed(1);

  const getStatusColor = (percentage) => {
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
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">Attendance</h1>
          <p className="text-gray-600 dark:text-gray-400">Monitor your class attendance records</p>
        </motion.div>

        {/* Overall Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <Card className="p-8 backdrop-blur-sm bg-white/70 dark:bg-gray-900/70 border-gray-200/50 dark:border-gray-700/50">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                  <CheckCircle className="w-10 h-10 text-white" />
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Overall Attendance</p>
                <p className={`text-4xl font-bold ${getStatusColor(parseFloat(overallPercentage))}`}>{overallPercentage}%</p>
              </div>
              
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                  <Calendar className="w-10 h-10 text-white" />
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Classes Attended</p>
                <p className="text-4xl font-bold text-gray-900 dark:text-white">{overallPresent}/{overallTotal}</p>
              </div>
              
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                  <TrendingUp className="w-10 h-10 text-white" />
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">This Month</p>
                <p className="text-4xl font-bold text-gray-900 dark:text-white">95%</p>
              </div>
            </div>
          </Card>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Monthly Chart */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="p-6 backdrop-blur-sm bg-white/70 dark:bg-gray-900/70 border-gray-200/50 dark:border-gray-700/50">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Monthly Attendance</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={ATTENDANCE_DATA}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                    <XAxis dataKey="month" stroke="#6B7280" />
                    <YAxis stroke="#6B7280" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                        border: '1px solid #E5E7EB',
                        borderRadius: '8px'
                      }}
                    />
                    <Bar dataKey="percentage" radius={[8, 8, 0, 0]}>
                      {ATTENDANCE_DATA.map((entry, index) => (
                        <Cell 
                          key={`cell-${index}`} 
                          fill={entry.percentage >= 90 ? '#10b981' : entry.percentage >= 75 ? '#f59e0b' : '#ef4444'} 
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </Card>
            </motion.div>

            {/* Subject-wise Attendance */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Subject-wise Attendance</h2>
              <div className="space-y-4">
                {SUBJECT_ATTENDANCE.map((subject, idx) => (
                  <Card key={subject.id} className="p-6 backdrop-blur-sm bg-white/70 dark:bg-gray-900/70 border-gray-200/50 dark:border-gray-700/50 hover-elevate" data-testid={`card-subject-${subject.id}`}>
                    <div className={`w-full h-2 rounded-full bg-gradient-to-r ${subject.color} mb-4`} />
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{subject.subject}</h3>
                      <Badge className={`${subject.percentage >= 90 ? 'bg-green-500' : subject.percentage >= 75 ? 'bg-yellow-500' : 'bg-red-500'} text-white`}>
                        {subject.percentage}%
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center text-sm text-gray-600 dark:text-gray-400">
                      <span>Present: {subject.present}/{subject.total} classes</span>
                      <span>Absent: {subject.total - subject.present}</span>
                    </div>
                  </Card>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Recent Records */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="p-6 backdrop-blur-sm bg-white/70 dark:bg-gray-900/70 border-gray-200/50 dark:border-gray-700/50">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Recent Records</h3>
                <div className="space-y-4">
                  {RECENT_RECORDS.map((record, idx) => (
                    <div key={idx} className="flex items-center justify-between pb-4 border-b border-gray-200 dark:border-gray-700 last:border-0">
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          {record.subject}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {new Date(record.date).toLocaleDateString()}
                        </p>
                      </div>
                      {record.status === 'present' ? (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-500" />
                      )}
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
