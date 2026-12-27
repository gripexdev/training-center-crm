import React from 'react'
import { Plus, Edit2, Trash2, Search, Filter, BookOpen } from 'lucide-react'

export const CourseTable: React.FC = () => {
  const mockCourses = [
    { id: '1', title: 'React Modern Development', code: 'JS-REA-01', duration: '40 hours', price: '2500 MAD', category: 'Web Development', status: 'Active' },
    { id: '2', title: 'Python for Data Science', code: 'PY-DAT-02', duration: '60 hours', price: '3200 MAD', category: 'Data Science', status: 'Active' },
    { id: '3', title: 'UX/UI Design Fundamentals', code: 'DS-UIX-03', duration: '30 hours', price: '1800 MAD', category: 'Design', status: 'Upcoming' },
    { id: '4', title: 'DevOps & Cloud Computing', code: 'DV-CLD-04', duration: '50 hours', price: '4500 MAD', category: 'Infrastructure', status: 'Active' },
    { id: '5', title: 'Advanced Java Spring Boot', code: 'JV-SPR-05', duration: '45 hours', price: '3000 MAD', category: 'Backend', status: 'Active' },
  ]

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#111111]">Course Catalog</h1>
          <p className="text-sm text-[#858585]">Manage training programs, curricula, and course pricing.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111111] text-white text-xs font-semibold hover:bg-black transition-all shadow-sm">
            <Plus size={16} /> New Course
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-[#EAEAEA] shadow-sm">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-6">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-[#858585]" />
            <input
              type="text"
              placeholder="Search courses..."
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
                <th className="pb-3 font-medium">Course Title</th>
                <th className="pb-3 font-medium">Code</th>
                <th className="pb-3 font-medium">Category</th>
                <th className="pb-3 font-medium">Duration</th>
                <th className="pb-3 font-medium">Price</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAEAEA] text-sm">
              {mockCourses.map((course) => (
                <tr key={course.id} className="hover:bg-[#FAFAF8]/60 transition-colors">
                  <td className="py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#FAFAF8] border border-[#EAEAEA] flex items-center justify-center text-[#111111]">
                        <BookOpen size={14} />
                      </div>
                      <span className="font-medium text-[#111111]">{course.title}</span>
                    </div>
                  </td>
                  <td className="py-3.5 text-[#858585] font-mono text-[10px]">{course.code}</td>
                  <td className="py-3.5">
                    <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-[#FAFAF8] text-[#111111] border border-[#EAEAEA]">
                      {course.category}
                    </span>
                  </td>
                  <td className="py-3.5 text-[#858585]">{course.duration}</td>
                  <td className="py-3.5 font-semibold text-[#111111]">{course.price}</td>
                  <td className="py-3.5">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                        course.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          course.status === 'Active' ? 'bg-emerald-500' : 'bg-amber-500'
                        }`}
                      ></span>
                      {course.status}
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
          <span>Showing 5 courses</span>
          <div className="flex items-center gap-2">
            <button disabled className="px-3 py-1.5 rounded-lg border border-[#EAEAEA] bg-[#FAFAF8] text-[#858585] opacity-50 cursor-not-allowed font-medium">Previous</button>
            <button disabled className="px-3 py-1.5 rounded-lg border border-[#EAEAEA] bg-[#FAFAF8] text-[#858585] opacity-50 cursor-not-allowed font-medium">Next</button>
          </div>
        </div>
      </div>
    </div>
  )
}
