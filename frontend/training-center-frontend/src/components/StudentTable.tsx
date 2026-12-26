import React from 'react'
import {
  Users, UserPlus, UserCheck, Loader2, XCircle,
  Search, Edit, Trash, Star, CheckCircle,
  Calendar, Clock, FileText, FileMinus, Shield,
  Filter, Menu, Map, Folder, FolderOpen,
  Location, Phone as PhoneIcon, Mail, ExternalLink,
  Info, MoreHorizontal, Export, Save, RefreshCcw
} from 'lucide-react'

export const StudentTable: React.FC = () => {
  const mockStudents = [
    { id: '1', firstName: 'Ahmed', lastName: 'Benali', email: 'ahmed@training.ma', phone: '+212 6 12 34 56 78', city: 'Casablanca', level: 'Advanced', status: 'Active', registrationDate: '2024-01-15' },
    { id: '2', firstName: 'Fatima', lastName: 'Zahra', email: 'fatima@training.ma', phone: '+212 6 98 76 54 32', city: 'Rabat', level: 'Intermediate', status: 'Active', registrationDate: '2024-02-20' },
    { id: '3', firstName: 'Mohammed', lastName: 'Elami', email: 'mohammed@training.ma', phone: '+212 6 55 44 33 22', city: 'Marrakech', level: 'Beginner', status: 'Inactive', registrationDate: '2023-11-10' },
    { id: '4', firstName: 'Khadija', lastName: 'Abidi', email: 'khadija@training.ma', phone: '+212 6 77 88 99 00', city: 'Fès', level: 'Advanced', status: 'Active', registrationDate: '2024-03-05' },
    { id: '5', firstName: 'Youssef', lastName: 'Bennani', email: 'youssef@training.ma', phone: '+212 6 22 33 44 55', city: 'Tanger', level: 'Intermediate', status: 'Active', registrationDate: '2024-01-28' },
  ]

  return (
    <div className="rounded-lg bg-card border border-border p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-primary">Student Management</h2>
          <p className="text-muted text-sm">5 students registered</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:opacity-90 transition-opacity">
            <UserPlus className="w-4 h-4" /> Add Student
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border/50">
              <th className="className="text-left text-xs font-medium text-muted uppercase tracking-wider"">Name</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider"">Email</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider"">Phone</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider"">Level</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider"">Status</th>
              <th className="text-right text-xs font-medium text-muted uppercase tracking-wider"">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockStudents.map((student) => (
              <tr key={student.id} className="border-b border-border/50 hover:bg-border/5 transition-colors">
                <td className="font-medium">{student.firstName} {student.lastName}</td>
                <td>{student.email}</td>
                <td>{student.phone}</td>
                <td>
                  <span className={`px-2 py-1 rounded text-xs ${student.level === 'Advanced' ? 'bg-success/10 text-success' : student.level === 'Intermediate' ? 'bg-info/10 text-info' : 'bg-warning/10 text-warning'}`}>
                    {student.level}
                  </span>
                </td>
                <td>
                  <span className={`px-2 py-1 rounded text-xs ${student.status === 'Active' ? 'bg-success/10 text-success' : 'bg-error/10 text-error'}`}>
                    {student.status}
                  </span>
                </td>
                <td className="text-right">
                  <button className="text-info hover:text-primary hover:underline text-sm">Edit</button>
                  <button className="text-error text-sm hover:text-warning hover:underline ml-3">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Empty state or stats */}
      <div className="py-8 text-center">
        <p className="text-muted/60">Use the sidebar to navigate between modules</p>
      </div>
    </div>
  )
}