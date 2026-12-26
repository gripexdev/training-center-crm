import React from 'react'
import {
  Users, UserPlus, UserCheck, Loader2, XCircle,
  Search, Edit, Trash, Star, CheckCircle,
  Calendar, Clock, FileText, FileMinus, Shield,
  Filter, Menu, Map, Folder, FolderOpen,
  Location, Phone as PhoneIcon, Mail, ExternalLink,
  Info, MoreHorizontal, Export, Save, RefreshCcw
} from 'lucide-react'

export const AttendanceTable: React.FC = () => {
  const mockAttendance = [
    { id: '1', studentId: '1', groupId: '1', sessionDate: '2024-01-15', status: 'Present', notes: 'Good participation' },
    { id: '2', studentId: '2', groupId: '1', sessionDate: '2024-01-15', status: 'Absent', notes: 'Sick - notified' },
    { id: '3', studentId: '3', groupId: '1', sessionDate: '2024-01-15', status: 'Late', notes: 'Arrived 15 min late' },
  ]

  return (
    <div className="rounded-lg bg-card border border-border p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-primary">Attendance Management</h2>
          <p className="text-muted text-sm">3 attendance records</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:opacity-90 transition-opacity">
            <UserPlus className="w-4 h-4" /> Record Attendance
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border/50">
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Student</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Group</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Session Date</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Status</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Notes</th>
              <th className="text-right text-xs font-medium text-muted uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockAttendance.map((record) => (
              <tr key={record.id} className="border-b border-border/50 hover:bg-border/5 transition-colors">
                <td className="font-medium">Student {record.studentId}</td>
                <td>{record.groupId ? 'Group ' + record.groupId : 'N/A'}</td>
                <td>{record.sessionDate}</td>
                <td>
                  <span className={`px-2 py-1 rounded text-xs ${record.status === 'Present' ? 'bg-success/10 text-success' : record.status === 'Absent' ? 'bg-error/10 text-error' : 'bg-warning/10 text-warning'}`}>
                    {record.status}
                  </span>
                </td>
                <td>{record.notes}</td>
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
        <p className="text-muted/60">Record and track student attendance per session</p>
      </div>
    </div>
  )
}