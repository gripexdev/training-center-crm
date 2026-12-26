import React from 'react'
import {
  Users, UserPlus, UserCheck, Loader2, XCircle,
  Search, Edit, Trash, Star, CheckCircle,
  Calendar, Clock, FileText, FileMinus, Shield,
  Filter, Menu, Map, Folder, FolderOpen,
  Location, Phone as PhoneIcon, Mail, ExternalLink,
  Info, MoreHorizontal, Export, Save, RefreshCcw
} from 'lucide-react'

export const EnrollmentTable: React.FC = () => {
  const mockEnrollments = [
    { id: '1', studentId: '1', courseId: '1', groupId: '1', enrollmentDate: '2024-01-15', status: 'Active', paidFeesMad: 15000, remainingFeesMad: 0, installmentPlan: 'Full Payment' },
    { id: '2', studentId: '2', courseId: '2', groupId: '2', enrollmentDate: '2024-02-01', status: 'Active', paidFeesMad: 8500, remainingFeesMad: 0, installmentPlan: 'Installment' },
  ]

  return (
    <div className="rounded-lg bg-card border border-border p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-primary">Enrollments</h2>
          <p className="text-muted text-sm">2 active enrollments</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:opacity-90 transition-opacity">
            <UserPlus className="w-4 h-4" /> New Enrollment
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border/50">
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Student</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Course</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Group</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Enrollment Date</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Status</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Paid</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Remaining</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Installment Plan</th>
              <th className="text-right text-xs font-medium text-muted uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockEnrollments.map((enrollment) => (
              <tr key={enrollment.id} className="border-b border-border/50 hover:bg-border/5 transition-colors">
                <td className="font-medium">Student {enrollment.studentId}</td>
                <td>{enrollment.courseId ? 'Course ' + enrollment.courseId : 'N/A'}</td>
                <td>{enrollment.groupId ? 'Group ' + enrollment.groupId : 'N/A'}</td>
                <td>{enrollment.enrollmentDate}</td>
                <td>
                  <span className={`px-2 py-1 rounded text-xs ${enrollment.status === 'Active' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'}`}>
                    {enrollment.status}
                  </span>
                </td>
                <td>{enrollment.paidFeesMad.toLocaleString()} MAD</td>
                <td>{enrollment.remainingFeesMad.toLocaleString()} MAD</td>
                <td>{enrollment.installmentPlan}</td>
                <td className="text-right">
                  <button className="text-info hover:text-primary text-sm underline">Details</button>
                  <button className="text-error text-sm hover:text-warning underline ml-3">Cancel</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="py-8 text-center">
        <p className="text-muted/60">Manage student enrollments in courses and groups</p>
      </div>
    </div>
  )
}