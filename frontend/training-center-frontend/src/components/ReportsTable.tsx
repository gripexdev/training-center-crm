import React from 'react'
import {
  Layout, Settings, Folder, FolderOpen, Calendar,
  Users, UserPlus, UserCheck, Search, Edit, Trash,
  Heart, Shield, CalendarDays, Mail, MailOpen,
  Users as Users2,
  Package, FileText, RefreshCcw, MoreHorizontal,
  CheckCircle, XCircle, Star, Clock,
} from 'lucide-react'

export const ReportsTable: React.FC = () => {
  const mockReports = [
    { id: '1', title: 'Student Enrollment Report', type: 'Enrollment', period: '2024 Q1', status: 'Ready', download: true },
    { id: '2', title: 'Revenue & Financial Report', type: 'Financial', period: '2024 Q1', status: 'Ready', download: true },
    { id: '3', title: 'Attendance Analysis', type: 'Attendance', period: '2024 Q1', status: 'Processing', download: false },
    { id: '4', title: 'Trainer Performance Report', type: 'Trainer', period: '2024 Q1', status: 'Ready', download: true },
  ]

  return (
    <div className="rounded-lg bg-card border border-border p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-primary">Reports & Analytics</h2>
          <p className="text-muted text-sm">4 reports available</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:opacity-90 transition-opacity">
            <UserPlus className="w-4 h-4" /> New Report
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border/50">
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Report</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Type</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Period</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Status</th>
              <th className="text-right text-xs font-medium text-muted uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockReports.map((report) => (
              <tr key={report.id} className="border-b border-border/50 hover:bg-border/5 transition-colors">
                <td className="font-medium">{report.title}</td>
                <td>
                  <span className="px-2 py-1 rounded text-xs bg-primary/10 text-primary">
                    {report.type}
                  </span>
                </td>
                <td>{report.period}</td>
                <td>
                  <span className={`px-2 py-1 rounded text-xs ${report.status === 'Ready' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'}`}>
                    {report.status}
                  </span>
                </td>
                <td className="text-right">
                  <button className="text-info hover:text-primary text-sm underline">View</button>
                  {report.download && (
                    <button className="text-success text-sm hover:text-warning underline ml-3">Download</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="py-8 text-center">
        <p className="text-muted/60">Generate and download reports for training center analytics</p>
      </div>
    </div>
  )
}