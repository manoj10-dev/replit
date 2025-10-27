import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Plus, Edit, Trash2, Calendar, BookOpen } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { assignmentStorage, courseStorage } from '@/lib/storage';

export default function TeacherAssignments() {
  const [assignments, setAssignments] = useState([]);
  const [courses, setCourses] = useState([]);
  
  useEffect(() => {
    setAssignments(assignmentStorage.get());
    setCourses(courseStorage.get());
  }, []);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingAssignment, setEditingAssignment] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    courseId: '',
    courseName: '',
    dueDate: '',
    maxMarks: '',
    description: '',
  });
  const { toast } = useToast();

  const handleCreate = () => {
    const newAssignment = {
      id: String(Date.now()),
      title: formData.title,
      courseName: formData.courseName,
      courseId: formData.courseId,
      dueDate: formData.dueDate,
      maxMarks: parseInt(formData.maxMarks),
      description: formData.description,
      status: 'pending',
      submissions: 0
    };
    const updated = assignmentStorage.add(newAssignment);
    setAssignments(updated);
    setIsDialogOpen(false);
    resetForm();
    toast({
      title: 'Assignment Created',
      description: 'The assignment has been created successfully.',
    });
  };

  const handleEdit = () => {
    const updated = assignments.map(a => 
      a.id === editingAssignment.id ? {
        ...a,
        title: formData.title,
        courseName: formData.courseName,
        courseId: formData.courseId,
        dueDate: formData.dueDate,
        maxMarks: parseInt(formData.maxMarks),
        description: formData.description
      } : a
    );
    assignmentStorage.set(updated);
    setAssignments(updated);
    setIsDialogOpen(false);
    setEditingAssignment(null);
    resetForm();
    toast({
      title: 'Assignment Updated',
      description: 'The assignment has been updated successfully.',
    });
  };

  const handleDelete = (id) => {
    const updated = assignmentStorage.delete(id);
    setAssignments(updated);
    toast({
      title: 'Assignment Deleted',
      description: 'The assignment has been deleted successfully.',
      variant: 'destructive',
    });
  };

  const openEditDialog = (assignment) => {
    setEditingAssignment(assignment);
    setFormData({
      title: assignment.title,
      courseId: assignment.courseId,
      courseName: assignment.courseName,
      dueDate: assignment.dueDate,
      maxMarks: String(assignment.maxMarks),
      description: assignment.description,
    });
    setIsDialogOpen(true);
  };

  const resetForm = () => {
    setFormData({
      title: '',
      courseId: '',
      courseName: '',
      dueDate: '',
      maxMarks: '',
      description: '',
    });
    setEditingAssignment(null);
  };

  const handleCourseChange = (courseId) => {
    const selectedCourse = courses.find(c => c.id === courseId);
    setFormData(prev => ({
      ...prev,
      courseId: courseId,
      courseName: selectedCourse ? selectedCourse.name : ''
    }));
  };

  const getDaysUntilDue = (dueDate) => {
    const days = Math.ceil((new Date(dueDate) - new Date()) / (1000 * 60 * 60 * 24));
    if (days < 0) return 'Overdue';
    if (days === 0) return 'Due today';
    if (days === 1) return 'Due tomorrow';
    return `${days} days left`;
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
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">Assignments</h1>
            <p className="text-gray-600 dark:text-gray-400">Create and manage course assignments</p>
          </div>
          
          <Dialog open={isDialogOpen} onOpenChange={(open) => {
            setIsDialogOpen(open);
            if (!open) {
              resetForm();
            }
          }}>
            <DialogTrigger asChild>
              <Button
                data-testid="button-create-assignment"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Assignment
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px] backdrop-blur-xl bg-white/95 dark:bg-gray-900/95">
              <DialogHeader>
                <DialogTitle>{editingAssignment ? 'Edit Assignment' : 'Create New Assignment'}</DialogTitle>
                <DialogDescription>
                  {editingAssignment ? 'Update assignment details below.' : 'Fill in the details to create a new assignment.'}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Assignment Title</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g., Calculus Problem Set 5"
                    data-testid="input-title"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="course">Course</Label>
                  <Select value={formData.courseId} onValueChange={handleCourseChange}>
                    <SelectTrigger data-testid="select-course">
                      <SelectValue placeholder="Select a course" />
                    </SelectTrigger>
                    <SelectContent>
                      {courses.map((course) => (
                        <SelectItem key={course.id} value={course.id}>
                          {course.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="dueDate">Due Date</Label>
                    <Input
                      id="dueDate"
                      type="date"
                      value={formData.dueDate}
                      onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                      data-testid="input-due-date"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="maxMarks">Max Marks</Label>
                    <Input
                      id="maxMarks"
                      type="number"
                      value={formData.maxMarks}
                      onChange={(e) => setFormData({ ...formData, maxMarks: e.target.value })}
                      placeholder="100"
                      data-testid="input-max-marks"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Assignment details and instructions..."
                    rows={4}
                    data-testid="input-description"
                  />
                </div>
                <div className="flex gap-2 pt-4">
                  <Button
                    onClick={editingAssignment ? handleEdit : handleCreate}
                    data-testid="button-submit"
                    className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                  >
                    {editingAssignment ? 'Update' : 'Create'}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setIsDialogOpen(false);
                      resetForm();
                    }}
                    className="hover-elevate"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </motion.div>

        {/* Assignments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {assignments.map((assignment, idx) => {
            const daysText = getDaysUntilDue(assignment.dueDate);
            const isOverdue = daysText === 'Overdue';
            const isDueSoon = daysText.includes('today') || daysText.includes('tomorrow');

            return (
              <motion.div
                key={assignment.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="p-6 backdrop-blur-sm bg-white/70 dark:bg-gray-900/70 border-gray-200/50 dark:border-gray-700/50 hover-elevate h-full flex flex-col" data-testid={`card-assignment-${assignment.id}`}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                      <BookOpen className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => openEditDialog(assignment)}
                        data-testid={`button-edit-${assignment.id}`}
                        className="h-8 w-8 hover-elevate"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => handleDelete(assignment.id)}
                        data-testid={`button-delete-${assignment.id}`}
                        className="h-8 w-8 text-red-500 hover:text-red-700 hover-elevate"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {assignment.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{assignment.courseName}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 flex-1">
                    {assignment.description}
                  </p>

                  <div className="space-y-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <Calendar className="w-4 h-4" />
                        <span>Due Date</span>
                      </div>
                      <Badge variant="outline" className={`text-xs ${
                        isOverdue ? 'border-red-500 text-red-500' : 
                        isDueSoon ? 'border-orange-500 text-orange-500' : ''
                      }`}>
                        {daysText}
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Max Marks</span>
                      <Badge className="bg-primary/10 text-primary border-primary/20">{assignment.maxMarks}</Badge>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Submissions</span>
                      <Badge className="bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20">
                        {assignment.submissions}/6
                      </Badge>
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
