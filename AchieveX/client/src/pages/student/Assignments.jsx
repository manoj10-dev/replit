import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { FileText, Upload, CheckCircle, Clock, AlertCircle, Download } from 'lucide-react';
import Confetti from 'react-confetti';
import { useWindowSize } from '@/hooks/useWindowSize';
import { assignmentStorage } from '@/lib/storage';

export default function StudentAssignments() {
  const [assignments, setAssignments] = useState([]);

  useEffect(() => {
    setAssignments(assignmentStorage.get());
  }, []);
  const [showConfetti, setShowConfetti] = useState(false);
  const { width, height } = useWindowSize();

  const handleFileUpload = (assignmentId) => {
    const updated = assignments.map(a => 
      a.id === assignmentId 
        ? { ...a, status: 'submitted', submittedFile: 'assignment_file.pdf' }
        : a
    );
    setAssignments(updated);
    assignmentStorage.set(updated);

    const allSubmitted = updated.every(a => a.status !== 'pending');
    if (allSubmitted && assignments.filter(a => a.status === 'pending').length === 1) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 5000);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-500';
      case 'submitted': return 'bg-blue-500';
      case 'graded': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending': return Clock;
      case 'submitted': return Upload;
      case 'graded': return CheckCircle;
      default: return AlertCircle;
    }
  };

  const getDaysUntilDue = (dueDate) => {
    const days = Math.ceil((new Date(dueDate) - new Date()) / (1000 * 60 * 60 * 24));
    return days;
  };

  const pendingCount = assignments.filter(a => a.status === 'pending').length;
  const submittedCount = assignments.filter(a => a.status === 'submitted').length;
  const gradedCount = assignments.filter(a => a.status === 'graded').length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-950 dark:to-blue-950">
      {showConfetti && <Confetti width={width} height={height} recycle={false} numberOfPieces={500} />}
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">Assignments</h1>
          <p className="text-gray-600 dark:text-gray-400">Track and submit your course assignments</p>
        </motion.div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {[
            { label: 'Pending', value: pendingCount, color: 'yellow', icon: Clock },
            { label: 'Submitted', value: submittedCount, color: 'blue', icon: Upload },
            { label: 'Graded', value: gradedCount, color: 'green', icon: CheckCircle },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className={`p-6 backdrop-blur-sm bg-white/70 dark:bg-gray-900/70 border-${stat.color}-200/50 dark:border-${stat.color}-700/50 hover-elevate`}>
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl bg-${stat.color}-500/10 flex items-center justify-center`}>
                    <stat.icon className={`w-6 h-6 text-${stat.color}-500`} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Assignments List */}
        <div className="space-y-4">
          {assignments.map((assignment, idx) => {
            const StatusIcon = getStatusIcon(assignment.status);
            const daysLeft = getDaysUntilDue(assignment.dueDate);
            const isOverdue = daysLeft < 0;
            const isDueSoon = daysLeft >= 0 && daysLeft <= 2;

            return (
              <motion.div
                key={assignment.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="p-6 backdrop-blur-sm bg-white/70 dark:bg-gray-900/70 border-gray-200/50 dark:border-gray-700/50 hover-elevate" data-testid={`card-assignment-${assignment.id}`}>
                  <div className="flex flex-col md:flex-row md:items-center gap-4">
                    {/* Icon */}
                    <div className={`w-12 h-12 rounded-xl ${getStatusColor(assignment.status)}/10 flex items-center justify-center flex-shrink-0`}>
                      <StatusIcon className={`w-6 h-6 ${getStatusColor(assignment.status).replace('bg-', 'text-')}`} />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                            {assignment.title}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{assignment.courseName}</p>
                        </div>
                        <Badge className={`${getStatusColor(assignment.status)} text-white capitalize`}>
                          {assignment.status}
                        </Badge>
                      </div>

                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{assignment.description}</p>

                      <div className="flex flex-wrap items-center gap-4 text-sm">
                        <div className={`flex items-center gap-1 ${isOverdue ? 'text-red-500' : isDueSoon ? 'text-orange-500' : 'text-gray-600 dark:text-gray-400'}`}>
                          <Clock className="w-4 h-4" />
                          <span>
                            Due: {new Date(assignment.dueDate).toLocaleDateString()} 
                            {isOverdue && ' (Overdue)'}
                            {isDueSoon && !isOverdue && ' (Due Soon!)'}
                          </span>
                        </div>
                        <div className="text-gray-600 dark:text-gray-400">
                          Max Marks: {assignment.maxMarks}
                        </div>
                        {assignment.status === 'graded' && (
                          <Badge className="bg-green-500 text-white">
                            Grade: {assignment.grade}
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col gap-2 flex-shrink-0">
                      {assignment.status === 'pending' && (
                        <div className="relative">
                          <Input
                            type="file"
                            id={`file-${assignment.id}`}
                            className="hidden"
                            onChange={() => handleFileUpload(assignment.id)}
                            data-testid={`input-file-${assignment.id}`}
                          />
                          <Button
                            onClick={() => document.getElementById(`file-${assignment.id}`).click()}
                            data-testid={`button-upload-${assignment.id}`}
                            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                          >
                            <Upload className="w-4 h-4 mr-2" />
                            Upload
                          </Button>
                        </div>
                      )}
                      {assignment.status === 'submitted' && (
                        <Button variant="outline" className="hover-elevate" data-testid={`button-view-${assignment.id}`}>
                          <FileText className="w-4 h-4 mr-2" />
                          View Submission
                        </Button>
                      )}
                      {assignment.status === 'graded' && (
                        <Button variant="outline" className="hover-elevate" data-testid={`button-download-${assignment.id}`}>
                          <Download className="w-4 h-4 mr-2" />
                          Download Feedback
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
