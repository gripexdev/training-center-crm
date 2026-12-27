import React from 'react'
import { UserPlus, Edit2, Trash2, Search, Filter } from 'lucide-react'

export const StudentTable: React.FC = () => {
  const mockStudents = [
    { id: '1', firstName: 'Ahmed', lastName: 'Benali', email: 'ahmed@training.ma', phone: '+212 6 12 34 56 78', city: 'Casablanca', level: 'Advanced', status: 'Active', registrationDate: '2024-01-15' },
    { id: '2', firstName: 'Fatima', lastName: 'Zahra', email: 'fatima@training.ma', phone: '+212 6 98 76 54 32', city: 'Rabat', level: 'Intermediate', status: 'Active', registrationDate: '2024-02-20' },
    { id: '3', firstName: 'Mohammed', lastName: 'Elami', email: 'mohammed@training.ma', phone: '+212 6 55 44 33 22', city: 'Marrakech', level: 'Beginner', status: 'Inactive', registrationDate: '2023-11-10' },
    { id: '4', firstName: 'Khadija', lastName: 'Abidi', email: 'khadija@training.ma', phone: '+212 6 77 88 99 00', city: 'Fès', level: 'Advanced', status: 'Active', registrationDate: '2024-03-05' },
    { id: '5', firstName: 'Youssef', lastName: 'Bennani', email: 'youssef@training.ma', phone: '+212 6 22 33 44 55', city: 'Tanger', level: 'Intermediate', status: 'Active', registrationDate: '2024-01-28' },
  ]

  return (
    <div className="space-y-6 pb-12">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#111111]">Student Directory</h1>
          <p className="text-sm text-[#858585]">Manage registered students, view contact details and enrollment statuses.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111111] text-white text-xs font-semibold hover:bg-black transition-all shadow-sm">
            <UserPlus size={16} /> Add Student
          </button>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="bg-white rounded-2xl p-6 border border-[#EAEAEA] shadow-sm">
        {/* Controls / Filter Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-6">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-[#858585]" />
            <input
              type="text"
              placeholder="Search by name, email..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-[#EAEAEA] bg-[#FAFAF8] text-xs text-[#111111] outline-none focus:border-[#111111] transition-colors"
            />
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-[#EAEAEA] bg-[#FAFAF8] text-xs font-medium text-[#111111] hover:bg-[#EAEAEA]/50 transition-colors">
              <Filter size={14} /> Filter
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#EAEAEA] text-xs font-semibold text-[#858585] uppercase tracking-wider">
                <th className="pb-3 font-medium">Name</th>
                <th className="pb-3 font-medium">Email</th>
                <th className="pb-3 font-medium">Phone</th>
                <th className="pb-3 font-medium">City</th>
                <th className="pb-3 font-medium">Level</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAEAEA] text-sm">
              {mockStudents.map((student) => (
                <tr key={student.id} className="hover:bg-[#FAFAF8]/60 transition-colors">
                  <td className="py-3.5 font-medium text-[#111111]">
                    {student.firstName} {student.lastName}
                  </td>
                  <td className="py-3.5 text-[#858585]">{student.email}</td>
                  <td className="py-3.5 text-[#858585]">{student.phone}</td>
                  <td className="py-3.5 text-[#858585]">{student.city}</td>
                  <td className="py-3.5">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-[#FAFAF8] text-[#111111] border border-[#EAEAEA]">
                      {student.level}
                    </span>
                  </td>
                  <td className="py-3.5">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                        student.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          student.status === 'Active' ? 'bg-emerald-500' : 'bg-rose-500'
                        }`}
                      ></span>
                      {student.status}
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

        {/* Footer Pagination */}
        <div className="flex items-center justify-between pt-4 mt-4 border-t border-[#EAEAEA] text-xs text-[#858585]">
          <span>Showing 1 to 5 of 5 entries</span>
          <div className="flex items-center gap-2">
            <button
              disabled
              className="px-3 py-1.5 rounded-lg border border-[#EAEAEA] bg-[#FAFAF8] text-[#858585] opacity-50 cursor-not-allowed font-medium"
            >
              Previous
            </button>
            <button
              disabled
              className="px-3 py-1.5 rounded-lg border border-[#EAEAEA] bg-[#FAFAF8] text-[#858585] opacity-50 cursor-not-allowed font-medium"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
