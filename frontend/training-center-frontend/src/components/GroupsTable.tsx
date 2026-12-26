import React from 'react'
import {
  Layout, Settings, Folder, FolderOpen, Calendar,
  Users, UserPlus, UserCheck, Search, Edit, Trash,
  Heart, Shield, CalendarDays, Mail, MailOpen,
  Users as Users2,
  Package, FileText, RefreshCcw, MoreHorizontal,
  CheckCircle, XCircle, Star, Clock,
} from 'lucide-react'

export const GroupsTable: React.FC = () => {
  const mockGroups = [
    { id: '1', name: 'Advanced Web Development', level: 'Expert', trainer: 'Dr Elami', students: 15, schedule: 'Mon/Wed 18:00-20:00', status: 'Active' },
    { id: '2', name: 'Data Science Bootcamp', level: 'Expert', trainer: 'Dr Saad', students: 8, schedule: 'Tue/Thu 17:00-19:00', status: 'Active' },
    { id: '3', name: 'Mobile App Development', level: 'Intermediate', trainer: 'Mr Bennani', students: 12, schedule: 'Mon/Wed 17:00-19:00', status: 'Pending' },
  ]

  return (
    <div className="rounded-lg bg-card border border-border p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-primary">Groups & Class Scheduling</h2>
          <p className="text-muted text-sm">3 groups active</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:opacity-90 transition-opacity">
            <UserPlus className="w-4 h-4" /> New Group
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border/50">
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Group</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Level</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Trainer</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Students</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Schedule</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Status</th>
              <th className="text-right text-xs font-medium text-muted uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockGroups.map((group) => (
              <tr key={group.id} className="border-b border-border/50 hover:bg-border/5 transition-colors">
                <td className="font-medium">{group.name}</td>
                <td>
                  <span className="px-2 py-1 rounded text-xs bg-primary/10 text-primary">
                    {group.level}
                  </span>
                </td>
                <td>{group.trainer}</td>
                <td>{group.students}</td>
                <td>{group.schedule}</td>
                <td>
                  <span className={`px-2 py-1 rounded text-xs ${group.status === 'Active' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'}`}>
                    {group.status}
                  </span>
                </td>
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
        <p className="text-muted/60">Manage training groups and class schedules</p>
      </div>
    </div>
  )
}