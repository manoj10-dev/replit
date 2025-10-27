import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Download, Save, Edit3 } from 'lucide-react';
import { jsPDF } from 'jspdf';
import { useToast } from '@/hooks/use-toast';
import { teacherMarkStorage } from '@/lib/storage';

const SUBJECTS = ['mathematics', 'dataStructures', 'physics', 'english'];
const SUBJECT_LABELS = {
  mathematics: 'Mathematics',
  dataStructures: 'Data Structures',
  physics: 'Physics',
  english: 'English'
};

export default function TeacherMarks() {
  const [marks, setMarks] = useState([]);
  const [editingCell, setEditingCell] = useState(null);
  const { toast } = useToast();

  useEffect(() => {
    setMarks(teacherMarkStorage.get());
  }, []);

  const handleMarkChange = (studentId, subject, value) => {
    const numValue = parseInt(value) || 0;
    if (numValue < 0 || numValue > 100) return;

    const updated = marks.map(student => 
      student.studentId === studentId
        ? { ...student, [subject]: numValue }
        : student
    );
    setMarks(updated);
    teacherMarkStorage.set(updated);
  };

  const handleSave = () => {
    teacherMarkStorage.set(marks);
    toast({
      title: 'Marks Saved',
      description: 'All marks have been saved successfully.',
    });
    setEditingCell(null);
  };

  const getGrade = (mark) => {
    if (mark >= 90) return 'A+';
    if (mark >= 85) return 'A';
    if (mark >= 80) return 'B+';
    if (mark >= 75) return 'B';
    return 'C';
  };

  const getGradeColor = (mark) => {
    if (mark >= 90) return 'text-green-500';
    if (mark >= 85) return 'text-blue-500';
    if (mark >= 80) return 'text-yellow-500';
    return 'text-orange-500';
  };

  const exportToPDF = () => {
    const doc = new jsPDF('landscape');
    
    doc.setFontSize(20);
    doc.setTextColor(99, 102, 241);
    doc.text('AchieveX', 148, 15, { align: 'center' });
    
    doc.setFontSize(16);
    doc.setTextColor(0, 0, 0);
    doc.text('Class Marks Report', 148, 25, { align: 'center' });
    
    doc.setFontSize(10);
    doc.text(`Semester: Fall 2024`, 20, 35);
    doc.text(`Generated: ${new Date().toLocaleDateString()}`, 20, 42);
    
    doc.setFillColor(99, 102, 241);
    doc.setTextColor(255, 255, 255);
    doc.rect(20, 50, 256, 8, 'F');
    
    doc.setFontSize(9);
    doc.text('Roll No.', 25, 55);
    doc.text('Student Name', 60, 55);
    doc.text('Math', 120, 55);
    doc.text('DS', 145, 55);
    doc.text('Physics', 165, 55);
    doc.text('English', 195, 55);
    doc.text('Avg', 225, 55);
    doc.text('Grade', 250, 55);
    
    doc.setTextColor(0, 0, 0);
    let y = 64;
    marks.forEach((student, idx) => {
      if (idx % 2 === 0) {
        doc.setFillColor(249, 250, 251);
        doc.rect(20, y - 5, 256, 8, 'F');
      }
      
      const avg = (student.mathematics + student.dataStructures + student.physics + student.english) / 4;
      
      doc.text(student.rollNumber, 25, y);
      doc.text(student.studentName, 60, y);
      doc.text(String(student.mathematics), 120, y);
      doc.text(String(student.dataStructures), 145, y);
      doc.text(String(student.physics), 165, y);
      doc.text(String(student.english), 195, y);
      doc.text(avg.toFixed(1), 225, y);
      doc.text(getGrade(avg), 250, y);
      
      y += 9;
    });
    
    doc.setFontSize(8);
    doc.setTextColor(128, 128, 128);
    doc.text('This is a computer-generated document.', 148, 190, { align: 'center' });
    
    doc.save('Class_Marks_Report.pdf');
    
    toast({
      title: 'PDF Exported',
      description: 'Class marks have been exported to PDF.',
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-950 dark:to-blue-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">Marks Management</h1>
            <p className="text-gray-600 dark:text-gray-400">Enter and manage student marks</p>
          </div>
          <div className="flex gap-3">
            <Button
              onClick={handleSave}
              data-testid="button-save-marks"
              variant="outline"
              className="hover-elevate"
            >
              <Save className="w-4 h-4 mr-2" />
              Save All
            </Button>
            <Button
              onClick={exportToPDF}
              data-testid="button-export-pdf"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg"
            >
              <Download className="w-4 h-4 mr-2" />
              Export to PDF
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="backdrop-blur-sm bg-white/70 dark:bg-gray-900/70 border-gray-200/50 dark:border-gray-700/50 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100/80 dark:bg-gray-800/80">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider sticky left-0 bg-gray-100/80 dark:bg-gray-800/80">
                      Student
                    </th>
                    {SUBJECTS.map(subject => (
                      <th key={subject} className="px-6 py-4 text-center text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                        {SUBJECT_LABELS[subject]}
                      </th>
                    ))}
                    <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                      Average
                    </th>
                    <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                      Grade
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {marks.map((student, idx) => {
                    const avg = (student.mathematics + student.dataStructures + student.physics + student.english) / 4;
                    
                    return (
                      <motion.tr
                        key={student.studentId}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: idx * 0.05 }}
                        className="hover:bg-gray-50 dark:hover:bg-gray-800/50"
                        data-testid={`row-student-${student.studentId}`}
                      >
                        <td className="px-6 py-4 whitespace-nowrap sticky left-0 bg-white/70 dark:bg-gray-900/70">
                          <div>
                            <p className="text-sm font-medium text-gray-900 dark:text-white">{student.studentName}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{student.rollNumber}</p>
                          </div>
                        </td>
                        {SUBJECTS.map(subject => (
                          <td key={subject} className="px-6 py-4 whitespace-nowrap text-center">
                            {editingCell === `${student.studentId}-${subject}` ? (
                              <Input
                                type="number"
                                min="0"
                                max="100"
                                value={student[subject]}
                                onChange={(e) => handleMarkChange(student.studentId, subject, e.target.value)}
                                onBlur={() => setEditingCell(null)}
                                autoFocus
                                className="w-20 mx-auto text-center"
                                data-testid={`input-mark-${student.studentId}-${subject}`}
                              />
                            ) : (
                              <div
                                className="flex items-center justify-center gap-2 cursor-pointer group"
                                onClick={() => setEditingCell(`${student.studentId}-${subject}`)}
                              >
                                <span className="text-sm font-medium text-gray-900 dark:text-white">
                                  {student[subject]}
                                </span>
                                <Edit3 className="w-3 h-3 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                              </div>
                            )}
                          </td>
                        ))}
                        <td className="px-6 py-4 whitespace-nowrap text-center">
                          <span className={`text-sm font-semibold ${getGradeColor(avg)}`}>
                            {avg.toFixed(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-center">
                          <Badge className={`${avg >= 90 ? 'bg-green-500' : avg >= 85 ? 'bg-blue-500' : avg >= 80 ? 'bg-yellow-500' : 'bg-orange-500'} text-white`}>
                            {getGrade(avg)}
                          </Badge>
                        </td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6 text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2"
        >
          <Edit3 className="w-4 h-4" />
          <span>Click on any mark to edit. Changes are saved automatically.</span>
        </motion.div>
      </div>
    </div>
  );
}
