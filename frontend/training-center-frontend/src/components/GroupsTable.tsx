import React from 'react'
import { Users, UserPlus, Edit2, Trash2, Search, Filter } from 'lucide-react'

export const GroupsTable: React.FC = () => {
  const mockGroups = [
    { id: '1', name: 'React Cohort - Spring 2024', course: 'React Modern Development', members: 25, trainer: 'Dr. Karim Alami', startDate: '2024-03-01', status: 'Active' },
    { id: '2', name: 'Data Science Batch A', course: 'Python for Data Science', members: 18, trainer: 'Yassine Touimi', startDate: '2024-02-15', status: 'Active' },
    { id: '3', name: 'UX/UI Design Group 3', course: 'UX/UI Design Fundamentals', members: 12, trainer: 'Sara Mansouri', startDate: '2024-03-10', status: 'Active' },
    { id: '4', name: 'Cloud Devops Team', course: 'DevOps & Cloud Computing', members: 10, trainer: 'Omar Belhaj', startDate: '2024-03-05', status: 'Upcoming' },
    { id: '5', name: 'Advanced Java Circle', course: 'Advanced Java Spring Boot', members: 15, trainer: 'Karim Naji', startDate: '2024-01-20', status: 'Active' },
  ]

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#111111]">Training Groups</h1>
          <p className="text-sm text-[#858585]">Manage cohort schedules, trainer assignments and group sizes.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111111] text-white text-xs font-semibold hover:bg-black transition-all shadow-sm">
            <UserPlus size={16} /> New Group
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-[#EAEAEA] shadow-sm">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-6">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-[#858585]" />
            <input
              type="text"
              placeholder="Search groups..."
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
                <th className="pb-3 font-medium">Group Name</th>
                <th className="pb-3 font-medium">Course</th>
                <th className="pb-3 font-medium">Members</th>
                <th className="pb-3 font-medium">Trainer</th>
                <th className="pb-3 font-medium">Start Date</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAEAEA] text-sm">
              {mockGroups.map((group) => (
                <tr key={group.id} className="hover:bg-[#FAFAF8]/60 transition-colors">
                  <td className="py-3.5 font-medium text-[#111111]">{group.name}</td>
                  <td className="py-3.5 text-[#858585]">{group.course}</td>
                  <td className="py-3.5">
                    <div className="flex items-center gap-1.5 text-xs text-[#111111]">
                      <Users size={12} className="text-[#858585]" />
                      {group.members}
                    </div>
                  </td>
                  <td className="py-3.5 text-[#858585]">{group.trainer}</td>
                  <td className="py-3.5 text-[#858585]">{group.startDate}</td>
                  <td className="py-3.5">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                        group.status === 'Active' ? 'bg-emerald-50 text-emerald-700' :
                        'bg-amber-50 text-amber-700'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          group.status === 'Active' ? 'bg-emerald-500' : 'bg-amber-500'
                        }`}
                      ></span>
                      {group.status}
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
          <span>5 groups in session</span>
          <div className="flex items-center gap-2">
            <button disabled className="px-3 py-1.5 rounded-lg border border-[#EAEAEA] bg-[#FAFAF8] text-[#858585] opacity-50 cursor-not-allowed font-medium">Previous</button>
            <button disabled className="px-3 py-1.5 rounded-lg border border-[#EAEAEA] bg-[#FAFAF8] text-[#858585] opacity-50 cursor-not-allowed font-medium">Next</button>
          </div>
        </div>
      </div>
    </div>
  )
}
