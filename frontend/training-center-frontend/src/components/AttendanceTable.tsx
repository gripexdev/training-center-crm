import React from 'react'
import { Calendar, CheckCircle2, XCircle, Clock, Search, Filter, ChevronDown } from 'lucide-react'

export const AttendanceTable: React.FC = () => {
  const mockAttendance = [
    { id: '1', studentName: 'Ahmed Benali', course: 'React Modern Development', date: '2024-03-15', status: 'Present', session: 'Morning' },
    { id: '2', studentName: 'Fatima Zahra', course: 'React Modern Development', date: '2024-03-15', status: 'Present', session: 'Morning' },
    { id: '3', studentName: 'Mohammed Elami', course: 'Python for Data Science', date: '2024-03-15', status: 'Absent', session: 'Afternoon' },
    { id: '4', studentName: 'Khadija Abidi', course: 'UX/UI Design', date: '2024-03-15', status: 'Late', session: 'Morning' },
    { id: '5', studentName: 'Youssef Bennani', course: 'Java Spring Boot', date: '2024-03-15', status: 'Present', session: 'Evening' },
  ]

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#111111]">Attendance Tracking</h1>
          <p className="text-sm text-[#858585]">Monitor student presence and manage session logs.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#EAEAEA] bg-white text-[#111111] text-xs font-semibold hover:bg-[#FAFAF8] transition-all shadow-sm">
            <Calendar size={16} /> Select Date
          </button>
          <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111111] text-white text-xs font-semibold hover:bg-black transition-all shadow-sm">
            Mark Attendance
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-[#EAEAEA] shadow-sm">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-[#858585]" />
              <input
                type="text"
                placeholder="Search students..."
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-[#EAEAEA] bg-[#FAFAF8] text-xs text-[#111111] outline-none focus:border-[#111111] transition-colors"
              />
            </div>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-[#EAEAEA] bg-[#FAFAF8] text-xs font-medium text-[#111111] hover:bg-[#EAEAEA]/50 transition-colors">
              Group: All <ChevronDown size={14} />
            </button>
            <button className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-[#EAEAEA] bg-[#FAFAF8] text-xs font-medium text-[#111111] hover:bg-[#EAEAEA]/50 transition-colors">
              <Filter size={14} /> Filter
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#EAEAEA] text-xs font-semibold text-[#858585] uppercase tracking-wider">
                <th className="pb-3 font-medium">Student Name</th>
                <th className="pb-3 font-medium">Course / Group</th>
                <th className="pb-3 font-medium">Date</th>
                <th className="pb-3 font-medium">Session</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAEAEA] text-sm">
              {mockAttendance.map((record) => (
                <tr key={record.id} className="hover:bg-[#FAFAF8]/60 transition-colors">
                  <td className="py-3.5 font-medium text-[#111111]">{record.studentName}</td>
                  <td className="py-3.5 text-[#858585]">{record.course}</td>
                  <td className="py-3.5 text-[#858585]">{record.date}</td>
                  <td className="py-3.5">
                    <span className="inline-flex items-center gap-1.5 text-[#111111] font-medium">
                      <Clock size={14} className="text-[#858585]" /> {record.session}
                    </span>
                  </td>
                  <td className="py-3.5">
                    {record.status === 'Present' && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
                        <CheckCircle2 size={14} /> Present
                      </span>
                    )}
                    {record.status === 'Absent' && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-rose-50 text-rose-700">
                        <XCircle size={14} /> Absent
                      </span>
                    )}
                    {record.status === 'Late' && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700">
                        <Clock size={14} /> Late
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 text-right">
                    <button className="text-xs font-semibold text-[#111111] hover:underline transition-all">
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between pt-4 mt-4 border-t border-[#EAEAEA] text-xs text-[#858585]">
          <span>Total 48 records for this date</span>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 rounded-lg border border-[#EAEAEA] bg-white text-[#111111] font-medium hover:bg-[#FAFAF8] transition-colors">1</button>
            <button className="px-3 py-1.5 rounded-lg border border-[#EAEAEA] bg-[#FAFAF8] text-[#858585] font-medium hover:bg-[#EAEAEA]/50 transition-colors">2</button>
            <button className="px-3 py-1.5 rounded-lg border border-[#EAEAEA] bg-[#FAFAF8] text-[#858585] font-medium hover:bg-[#EAEAEA]/50 transition-colors">3</button>
          </div>
        </div>
      </div>
    </div>
  )
}
