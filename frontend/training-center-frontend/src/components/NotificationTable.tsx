import React from 'react'
import {
  Layout, Settings, Folder, FolderOpen, Calendar,
  Users, UserPlus, UserCheck, Search, Edit, Trash,
  Heart, Shield, CalendarDays, Mail, MailOpen,
  Users as Users2,
  Package, FileText, RefreshCcw, MoreHorizontal,
  CheckCircle, XCircle, Star, Clock,
} from 'lucide-react'

export const NotificationTable: React.FC = () => {
  const mockNotifications = [
    { id: '1', userId: '1', type: 'info', title: 'New student enrollment', message: 'Ahmed Benali has been enrolled in the Advanced course', isRead: false, createdAt: '2024-01-15' },
    { id: '2', userId: '1', type: 'success', title: 'Payment received', message: 'Payment of 15000 MAD received for course fee', isRead: true, createdAt: '2024-01-18' },
    { id: '3', userId: '1', type: 'warning', title: 'Attendance alert', message: '3 students absent from today\'s session', isRead: false, createdAt: '2024-01-20' },
    { id: '4', userId: '1', type: 'info', title: 'New trainer added', message: 'Dr Elami has been added to the trainer list', isRead: true, createdAt: '2024-01-22' },
  ]

  return (
    <div className="rounded-lg bg-card border border-border p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-primary">Notifications</h2>
          <p className="text-muted text-sm">4 recent notifications</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:opacity-90 transition-opacity">
            <UserPlus className="w-4 h-4" /> Mark All Read
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border/50">
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Type</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Title</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Message</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Date</th>
              <th className="text-right text-xs font-medium text-muted uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockNotifications.map((notification) => (
              <tr key={notification.id} className="border-b border-border/50 hover:bg-border/5 transition-colors">
                <td>
                  <span className={`px-2 py-1 rounded text-xs ${notification.type === 'info' ? 'bg-primary/10 text-primary' : notification.type === 'success' ? 'bg-success/10 text-success' : notification.type === 'warning' ? 'bg-warning/10 text-warning' : 'bg-error/10 text-error'}`}>
                    {notification.type}
                  </span>
                </td>
                <td className="font-medium">{notification.title}</td>
                <td>{notification.message}</td>
                <td>{notification.createdAt}</td>
                <td className="text-right">
                  <button className="text-info text-sm hover:text-primary underline">Details</button>
                  <button className="text-error text-sm hover:text-warning underline ml-3">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="py-8 text-center">
        <p className="text-muted/60">Stay updated on training center activities and alerts</p>
      </div>
    </div>
  )
}