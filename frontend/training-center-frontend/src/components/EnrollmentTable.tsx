import React from 'react'
import { UserPlus, Edit2, Trash2, Search, Filter } from 'lucide-react'

export const EnrollmentTable: React.FC = () => {
  const mockEnrollments = [
    { id: '1', student: 'Ahmed Benali', course: 'React Modern Development', enrolledDate: '2024-03-15', status: 'Active', progress: '65%' },
    { id: '2', student: 'Fatima Zahra', course: 'Python for Data Science', enrolledDate: '2024-02-20', status: 'Active', progress: '40%' },
    { id: '3', student: 'Mohammed Elami', course: 'UX/UI Design Fundamentals', enrolledDate: '2024-03-10', status: 'Completed', progress: '100%' },
    { id: '4', student: 'Khadija Abidi', course: 'DevOps & Cloud Computing', enrolledDate: '2024-03-12', status: 'Active', progress: '30%' },
    { id: '5', student: 'Youssef Bennani', course: 'Advanced Java Spring Boot', enrolledDate: '2024-03-05', status: 'Active', progress: '55%' },
  ]

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#111111]">Enrollments</h1>
          <p className="text-sm text-[#858585]">Manage student course registrations and track progress.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111111] text-white text-xs font-semibold hover:bg-black transition-all shadow-sm">
            <UserPlus size={16} /> New Enrollment
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-[#EAEAEA] shadow-sm">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-6">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-[#858585]" />
            <input
              type="text"
              placeholder="Search enrollments..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-[#EAEAEA] bg-[#FAFAF8] text-xs text-[#111111] outline-none focus:border-[#111111] transition-colors"
            />
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-[#EAEAEA] bg-[#FAFAF8] text-xs font-medium text-[#111111] hover:bg-[#EAEAEA]/50 transition-colors">
              <Filter size={14} /> Filter
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#EAEAEA] text-xs font-semibold text-[#858585] uppercase tracking-wider">
                <th className="pb-3 font-medium">Student</th>
                <th className="pb-3 font-medium">Course</th>
                <th className="pb-3 font-medium">Enrolled</th>
                <th className="pb-3 font-medium">Progress</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAEAEA] text-sm">
              {mockEnrollments.map((enrollment) => (
                <tr key={enrollment.id} className="hover:bg-[#FAFAF8]/60 transition-colors">
                  <td className="py-3.5 font-medium text-[#111111]">{enrollment.student}</td>
                  <td className="py-3.5 text-[#858585]">{enrollment.course}</td>
                  <td className="py-3.5 text-[#858585]">{enrollment.enrolledDate}</td>
                  <td className="py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-[#EAEAEA] rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-400 rounded-full" style={{ width: enrollment.progress }}></div>
                      </div>
                      <span className="text-xs text-[#858585] font-medium">{enrollment.progress}</span>
                    </div>
                  </td>
                  <td className="py-3.5">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                        enrollment.status === 'Active' ? 'bg-emerald-50 text-emerald-700' :
                        enrollment.status === 'Completed' ? 'bg-teal-50 text-teal-700' :
                        'bg-rose-50 text-rose-700'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          enrollment.status === 'Active' ? 'bg-emerald-500' :
                          enrollment.status === 'Completed' ? 'bg-teal-500' :
                          'bg-rose-500'
                        }`}
                      ></span>
                      {enrollment.status}
                    </span>
                  </td>
                  <td className="py-3.5 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button className="p-1.5 text-[#858585] hover:text-[#111111] hover:bg-[#FAFAF8] rounded-lg transition-all">
                        <Edit2 size={16} />
                      </button>
                      <button className="p-1.5 text-[#858585] hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between pt-4 mt-4 border-t border-[#EAEAEA] text-xs text-[#858585]">
          <span>5 active enrollments</span>
          <div className="flex items-center gap-2">
            <button disabled className="px-3 py-1.5 rounded-lg border border-[#EAEAEA] bg-[#FAFAF8] text-[#858585] opacity-50 cursor-not-allowed font-medium">Previous</button>
            <button disabled className="px-3 py-1.5 rounded-lg border border-[#EAEAEA] bg-[#FAFAF8] text-[#858585] opacity-50 cursor-not-allowed font-medium">Next</button>
          </div>
        </div>
      </div>
    </div>
  )
}
