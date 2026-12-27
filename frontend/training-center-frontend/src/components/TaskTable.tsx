import React from 'react'
import { Plus, Edit2, Trash2, Search, Filter, Calendar, User, AlertTriangle, CheckCircle2, Clock } from 'lucide-react'

export const TaskTable: React.FC = () => {
  const mockTasks = [
    { id: '1', title: 'Student Progress Evaluation', assignedTo: 'Dr. Karim Alami', dueDate: '2024-03-20', priority: 'High', status: 'In Progress' },
    { id: '2', title: 'Curriculum Update - React', assignedTo: 'Sara Mansouri', dueDate: '2024-03-25', priority: 'Medium', status: 'Pending' },
    { id: '3', title: 'Quarterly Revenue Report', assignedTo: 'Omar Belhaj', dueDate: '2024-03-18', priority: 'High', status: 'Completed' },
    { id: '4', title: 'New Course Material Review', assignedTo: 'Yassine Touimi', dueDate: '2024-03-22', priority: 'Low', status: 'Pending' },
    { id: '5', title: 'Student Satisfaction Survey', assignedTo: 'Laila Benzekri', dueDate: '2024-03-30', priority: 'Medium', status: 'In Progress' },
  ]

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#111111]">Task Management</h1>
          <p className="text-sm text-[#858585]">Track assignments, deadlines and progress across all departments.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111111] text-white text-xs font-semibold hover:bg-black transition-all shadow-sm">
            <Plus size={16} /> New Task
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-[#EAEAEA] shadow-sm">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-6">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-[#858585]" />
            <input
              type="text"
              placeholder="Search tasks..."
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
                <th className="pb-3 font-medium">Task Name</th>
                <th className="pb-3 font-medium">Assigned To</th>
                <th className="pb-3 font-medium">Due Date</th>
                <th className="pb-3 font-medium">Priority</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAEAEA] text-sm">
              {mockTasks.map((task) => (
                <tr key={task.id} className="hover:bg-[#FAFAF8]/60 transition-colors">
                  <td className="py-3.5 font-medium text-[#111111]">{task.title}</td>
                  <td className="py-3.5">
                    <div className="flex items-center gap-1.5 text-xs text-[#111111]">
                      <User size={12} className="text-[#858585]" />
                      {task.assignedTo}
                    </div>
                  </td>
                  <td className="py-3.5">
                    <div className="flex items-center gap-1.5 text-xs text-[#858585]">
                      <Calendar size={12} />
                      {task.dueDate}
                    </div>
                  </td>
                  <td className="py-3.5">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                        task.priority === 'High' ? 'bg-rose-50 text-rose-700' :
                        task.priority === 'Medium' ? 'bg-amber-50 text-amber-700' :
                        'bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      {task.priority}
                    </span>
                  </td>
                  <td className="py-3.5">
                    {task.status === 'Completed' && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
                        <CheckCircle2 size={14} /> Completed
                      </span>
                    )}
                    {task.status === 'In Progress' && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700">
                        <Clock size={14} /> In Progress
                      </span>
                    )}
                    {task.status === 'Pending' && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-rose-50 text-rose-700">
                        <AlertTriangle size={14} /> Pending
                      </span>
                    )}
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
          <span>5 tasks due this month</span>
          <div className="flex items-center gap-2">
            <button disabled className="px-3 py-1.5 rounded-lg border border-[#EAEAEA] bg-[#FAFAF8] text-[#858585] opacity-50 cursor-not-allowed font-medium">Previous</button>
            <button disabled className="px-3 py-1.5 rounded-lg border border-[#EAEAEA] bg-[#FAFAF8] text-[#858585] opacity-50 cursor-not-allowed font-medium">Next</button>
          </div>
        </div>
      </div>
    </div>
  )
}
