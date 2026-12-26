import React from 'react'
import {
  Layout, Settings, Folder, FolderOpen, Calendar,
  Users, UserPlus, UserCheck, Search, Edit, Trash,
  Heart, Shield, CalendarDays, Mail, MailOpen,
  Users as Users2,
  Package, FileText, RefreshCcw, MoreHorizontal,
  CheckCircle, XCircle, Star, Clock,
} from 'lucide-react'

export const CourseTable: React.FC = () => {
  const mockCourses = [
    { id: '1', name: 'Advanced Web Development', level: 'Expert', duration: '12 weeks', students: 15, status: 'Active', fee: '15000' },
    { id: '2', name: 'Data Science Bootcamp', level: 'Expert', duration: '16 weeks', students: 8, status: 'Active', fee: '18000' },
    { id: '3', name: 'Mobile App Development', level: 'Intermediate', duration: '8 weeks', students: 12, status: 'Pending', fee: '12000' },
    { id: '4', name: 'UI/UX Design Professional', level: 'Intermediate', duration: '10 weeks', students: 6, status: 'Active', fee: '14000' },
  ]

  return (
    <div className="rounded-lg bg-card border border-border p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-primary">Courses & Programs</h2>
          <p className="text-muted text-sm">4 courses active</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:opacity-90 transition-opacity">
            <UserPlus className="w-4 h-4" /> New Course
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border/50">
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Course</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Level</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Duration</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Students</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Status</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Fee (MAD)</th>
              <th className="text-right text-xs font-medium text-muted uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockCourses.map((course) => (
              <tr key={course.id} className="border-b border-border/50 hover:bg-border/5 transition-colors">
                <td className="font-medium">{course.name}</td>
                <td>
                  <span className="px-2 py-1 rounded text-xs bg-primary/10 text-primary">
                    {course.level}
                  </span>
                </td>
                <td>{course.duration}</td>
                <td>{course.students}</td>
                <td>
                  <span className={`px-2 py-1 rounded text-xs ${course.status === 'Active' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'}`}>
                    {course.status}
                  </span>
                </td>
                <td className="font-medium">{course.fee} Dh</td>
                <td className="text-right">
                  <button className="text-info hover:text-primary text-sm underline">Edit</button>
                  <button className="text-error text-sm hover:text-warning underline ml-3">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="py-8 text-center">
        <p className="text-muted/60">Manage training courses and program offerings</p>
      </div>
    </div>
  )
}