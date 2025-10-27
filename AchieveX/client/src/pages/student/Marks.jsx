import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Download, Award, TrendingUp, Star } from 'lucide-react';
import { jsPDF } from 'jspdf';
import Confetti from 'react-confetti';
import { useWindowSize } from '@/hooks/useWindowSize';
import { useAuth } from '@/contexts/AuthContext';
import { markStorage } from '@/lib/storage';

export default function StudentMarks() {
  const [showConfetti, setShowConfetti] = useState(false);
  const { width, height } = useWindowSize();
  const { user } = useAuth();
  const [MARKS, setMarks] = useState([]);

  useEffect(() => {
    setMarks(markStorage.get());
  }, []);

  const totalMarks = MARKS.reduce((sum, m) => sum + m.marks, 0);
  const totalMaxMarks = MARKS.reduce((sum, m) => sum + m.maxMarks, 0);
  const percentage = ((totalMarks / totalMaxMarks) * 100).toFixed(2);
  const averageGrade = percentage >= 90 ? 'A+' : percentage >= 85 ? 'A' : percentage >= 80 ? 'B+' : 'B';

  useEffect(() => {
    if (averageGrade === 'A+' || averageGrade === 'A') {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 5000);
    }
  }, [averageGrade]);

  const exportToPDF = () => {
    const doc = new jsPDF();
    
    // Title
    doc.setFontSize(20);
    doc.setTextColor(99, 102, 241);
    doc.text('AchieveX', 105, 15, { align: 'center' });
    
    doc.setFontSize(16);
    doc.setTextColor(0, 0, 0);
    doc.text('Academic Performance Report', 105, 25, { align: 'center' });
    
    // Student Info
    doc.setFontSize(11);
    doc.text(`Student: ${user?.name || 'Student'}`, 20, 40);
    doc.text(`Roll Number: ${user?.rollNumber || 'N/A'}`, 20, 47);
    doc.text(`Semester: Fall 2024`, 20, 54);
    doc.text(`Generated: ${new Date().toLocaleDateString()}`, 20, 61);
    
    // Summary Box
    doc.setFillColor(239, 246, 255);
    doc.rect(20, 70, 170, 25, 'F');
    doc.setFontSize(12);
    doc.text(`Overall Percentage: ${percentage}%`, 25, 80);
    doc.text(`Average Grade: ${averageGrade}`, 25, 88);
    
    // Table Header
    doc.setFillColor(99, 102, 241);
    doc.setTextColor(255, 255, 255);
    doc.rect(20, 105, 170, 10, 'F');
    doc.setFontSize(10);
    doc.text('Subject', 25, 111);
    doc.text('Marks', 105, 111);
    doc.text('Max Marks', 135, 111);
    doc.text('Grade', 165, 111);
    
    // Table Rows
    doc.setTextColor(0, 0, 0);
    let y = 121;
    MARKS.forEach((mark, idx) => {
      if (idx % 2 === 0) {
        doc.setFillColor(249, 250, 251);
        doc.rect(20, y - 6, 170, 10, 'F');
      }
      doc.text(mark.subject, 25, y);
      doc.text(mark.marks.toString(), 105, y);
      doc.text(mark.maxMarks.toString(), 135, y);
      doc.text(mark.grade, 165, y);
      y += 10;
    });
    
    // Footer
    doc.setFontSize(8);
    doc.setTextColor(128, 128, 128);
    doc.text('This is a computer-generated document and does not require a signature.', 105, 280, { align: 'center' });
    
    doc.save(`${user?.name?.replace(/\s+/g, '_')}_Marks_Report.pdf`);
  };

  const getGradeColor = (grade) => {
    if (grade === 'A+') return 'from-green-500 to-emerald-500';
    if (grade === 'A') return 'from-blue-500 to-cyan-500';
    if (grade === 'B+') return 'from-yellow-500 to-orange-500';
    return 'from-gray-500 to-gray-600';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-950 dark:to-blue-950">
      {showConfetti && <Confetti width={width} height={height} recycle={false} numberOfPieces={500} />}
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">Marks & Reports</h1>
            <p className="text-gray-600 dark:text-gray-400">Track your academic performance</p>
          </div>
          <Button
            onClick={exportToPDF}
            data-testid="button-export-pdf"
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg"
          >
            <Download className="w-4 h-4 mr-2" />
            Export to PDF
          </Button>
        </motion.div>

        {/* Summary Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <Card className="p-8 backdrop-blur-sm bg-white/70 dark:bg-gray-900/70 border-gray-200/50 dark:border-gray-700/50">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                  <Award className="w-10 h-10 text-white" />
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Overall Percentage</p>
                <p className="text-4xl font-bold text-gray-900 dark:text-white">{percentage}%</p>
              </div>
              
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                  <Star className="w-10 h-10 text-white" />
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Average Grade</p>
                <p className="text-4xl font-bold text-gray-900 dark:text-white">{averageGrade}</p>
              </div>
              
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                  <TrendingUp className="w-10 h-10 text-white" />
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Marks</p>
                <p className="text-4xl font-bold text-gray-900 dark:text-white">{totalMarks}/{totalMaxMarks}</p>
              </div>
            </div>

            <div className="mt-8">
              <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
                <span>Overall Progress</span>
                <span>{percentage}%</span>
              </div>
              <Progress value={parseFloat(percentage)} className="h-3" />
            </div>
          </Card>
        </motion.div>

        {/* Subject-wise Marks */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Subject-wise Performance</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MARKS.map((mark, idx) => (
              <motion.div
                key={mark.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 + 0.2 }}
              >
                <Card className="p-6 backdrop-blur-sm bg-white/70 dark:bg-gray-900/70 border-gray-200/50 dark:border-gray-700/50 hover-elevate" data-testid={`card-subject-${mark.id}`}>
                  <div className={`w-full h-2 rounded-full bg-gradient-to-r ${getGradeColor(mark.grade)} mb-4`} />
                  
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                        {mark.subject}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{mark.semester}</p>
                    </div>
                    <Badge className={`bg-gradient-to-r ${getGradeColor(mark.grade)} text-white text-lg px-3 py-1`}>
                      {mark.grade}
                    </Badge>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Marks Obtained</span>
                      <span className="text-xl font-bold text-gray-900 dark:text-white">{mark.marks}/{mark.maxMarks}</span>
                    </div>
                    <Progress value={(mark.marks / mark.maxMarks) * 100} className="h-2" />
                    <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                      <span>Percentage</span>
                      <span>{((mark.marks / mark.maxMarks) * 100).toFixed(1)}%</span>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
