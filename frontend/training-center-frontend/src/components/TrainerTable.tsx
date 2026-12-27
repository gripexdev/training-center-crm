import React from 'react'
import { UserPlus, Edit2, Trash2, Search, Filter, Mail, Phone, Briefcase } from 'lucide-react'

export const TrainerTable: React.FC = () => {
  const mockTrainers = [
    { id: '1', name: 'Dr. Karim Alami', email: 'karim@training.ma', phone: '+212 6 11 22 33 44', specialty: 'Web Development', experience: '12 years', status: 'Active' },
    { id: '2', name: 'Sara Mansouri', email: 'sara@training.ma', phone: '+212 6 55 66 77 88', specialty: 'UX/UI Design', experience: '8 years', status: 'Active' },
    { id: '3', name: 'Yassine Touimi', email: 'yassine@training.ma', phone: '+212 6 99 00 11 22', specialty: 'Data Science', experience: '5 years', status: 'On Leave' },
    { id: '4', name: 'Laila Benzekri', email: 'laila@training.ma', phone: '+212 6 33 44 55 66', specialty: 'Soft Skills', experience: '10 years', status: 'Active' },
    { id: '5', name: 'Omar Idrissi', email: 'omar@training.ma', phone: '+212 6 77 88 99 00', specialty: 'Cybersecurity', experience: '15 years', status: 'Active' },
  ]

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#111111]">Instructors</h1>
          <p className="text-sm text-[#858585]">Manage teaching staff, their specialties and contact information.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111111] text-white text-xs font-semibold hover:bg-black transition-all shadow-sm">
            <UserPlus size={16} /> Add Instructor
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-[#EAEAEA] shadow-sm">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-6">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-[#858585]" />
            <input
              type="text"
              placeholder="Search instructors..."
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
                <th className="pb-3 font-medium">Instructor Name</th>
                <th className="pb-3 font-medium">Specialty</th>
                <th className="pb-3 font-medium">Contact</th>
                <th className="pb-3 font-medium">Experience</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAEAEA] text-sm">
              {mockTrainers.map((trainer) => (
                <tr key={trainer.id} className="hover:bg-[#FAFAF8]/60 transition-colors">
                  <td className="py-3.5 font-medium text-[#111111]">{trainer.name}</td>
                  <td className="py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-[#FAFAF8] border border-[#EAEAEA] flex items-center justify-center text-[#858585]">
                        <Briefcase size={12} />
                      </div>
                      <span className="text-[#111111] font-medium">{trainer.specialty}</span>
                    </div>
                  </td>
                  <td className="py-3.5">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-1.5 text-xs text-[#858585]">
                        <Mail size={12} /> {trainer.email}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-[#858585]">
                        <Phone size={12} /> {trainer.phone}
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 text-[#858585]">{trainer.experience}</td>
                  <td className="py-3.5">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                        trainer.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          trainer.status === 'Active' ? 'bg-emerald-500' : 'bg-amber-500'
                        }`}
                      ></span>
                      {trainer.status}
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
          <span>5 instructors listed</span>
          <div className="flex items-center gap-2">
            <button disabled className="px-3 py-1.5 rounded-lg border border-[#EAEAEA] bg-[#FAFAF8] text-[#858585] opacity-50 cursor-not-allowed font-medium">Previous</button>
            <button disabled className="px-3 py-1.5 rounded-lg border border-[#EAEAEA] bg-[#FAFAF8] text-[#858585] opacity-50 cursor-not-allowed font-medium">Next</button>
          </div>
        </div>
      </div>
    </div>
  )
}
