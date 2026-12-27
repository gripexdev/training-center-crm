import React from 'react'
import { Bell, Search, Filter, Check, AlertCircle, Info, CheckCheck } from 'lucide-react'

export const NotificationTable: React.FC = () => {
  const mockNotifications = [
    { id: '1', title: 'Student Enrollment Confirmation', message: 'Ahmed Benali has been enrolled in React Modern Development course.', time: '2 hours ago', type: 'info', read: false },
    { id: '2', title: 'Payment Received', message: 'Fatima Zahra completed payment for Python for Data Science.', time: '5 hours ago', type: 'success', read: true },
    { id: '3', title: 'Course Deadline Reminder', message: 'React course materials are due for review by end of week.', time: '1 day ago', type: 'warning', read: false },
    { id: '4', title: 'New Lead Generated', message: 'Yasmina Fassi submitted an inquiry about UX/UI Design courses.', time: '2 days ago', type: 'info', read: true },
    { id: '5', title: 'Weekly Attendance Report', message: '78% average attendance recorded this week.', time: '3 days ago', type: 'success', read: true },
  ]

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#111111]">Notifications</h1>
          <p className="text-sm text-[#858585]">Stay updated with system alerts, announcements, and activity logs.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#EAEAEA] bg-white text-[#111111] text-xs font-semibold hover:bg-[#FAFAF8] transition-all shadow-sm">
            <CheckCheck size={16} /> Mark All Read
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-[#EAEAEA] shadow-sm">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-6">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-[#858585]" />
            <input
              type="text"
              placeholder="Search notifications..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-[#EAEAEA] bg-[#FAFAF8] text-xs text-[#111111] outline-none focus:border-[#111111] transition-colors"
            />
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto justify-right">
            <button className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-[#EAEAEA] bg-[#FAFAF8] text-xs font-medium text-[#111111] hover:bg-[#EAEAEA]/50 transition-colors">
              <Filter size={14} /> Filter
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#EAEAEA] text-xs font-semibold text-[#858585] uppercase tracking-wider">
                <th className="pb-3 font-medium">Type</th>
                <th className="pb-3 font-medium">Title</th>
                <th className="pb-3 font-medium">Message</th>
                <th className="pb-3 font-medium">Time</th>
                <th className="pb-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAEAEA] text-sm">
              {mockNotifications.map((notification) => {
                const getTypeIcon = () => {
                  switch (notification.type) {
                    case 'success': return <Check size={14} className="text-emerald-500" />
                    case 'warning': return <AlertCircle size={14} className="text-amber-500" />
                    case 'info': return <Info size={14} className="text-[#111111]" />
                    default: return <Bell size={14} className="text-[#858585]" />
                  }
                }
                return (
                  <tr key={notification.id} className={`hover:bg-[#FAFAF8]/60 transition-colors ${!notification.read ? 'bg-amber-50/50' : ''}`}>
                    <td className="py-3.5">
                      <div className="flex items-center gap-1.5">
                        {getTypeIcon()}
                      </div>
                    </td>
                    <td className="py-3.5 font-medium text-[#111111]">{notification.title}</td>
                    <td className="py-3.5 text-[#858585] text-xs max-w-xs">{notification.message}</td>
                    <td className="py-3.5 text-[#858585] text-xs">{notification.time}</td>
                    <td className="py-3.5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {!notification.read && (
                          <button className="p-1.5 text-[#858585] hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all">
                            <Check size={16} />
                          </button>
                        )}
                        <button className="p-1.5 text-[#858585] hover:text-[#111111] hover:bg-[#FAFAF8] rounded-lg transition-all">
                          <Bell size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between pt-4 mt-4 border-t border-[#EAEAEA] text-xs text-[#858585]">
          <span>Showing 5 of 24 notifications</span>
          <div className="flex items-center gap-2">
            <button disabled className="px-3 py-1.5 rounded-lg border border-[#EAEAEA] bg-[#FAFAF8] text-[#858585] opacity-50 cursor-not-allowed font-medium">Previous</button>
            <button disabled className="px-3 py-1.5 rounded-lg border border-[#EAEAEA] bg-[#FAFAF8] text-[#858585] opacity-50 cursor-not-allowed font-medium">Next</button>
          </div>
        </div>
      </div>
    </div>
  )
}