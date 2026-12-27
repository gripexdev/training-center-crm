import React from 'react'
import { UserPlus, Edit2, Trash2, Search, Filter, Phone, Mail, MapPin } from 'lucide-react'

export const LeadTable: React.FC = () => {
  const mockLeads = [
    { id: '1', name: 'Amine Cherif', email: 'amine@example.com', phone: '+212 6 00 11 22 33', location: 'Casablanca', source: 'Website', status: 'New', createdAt: '2024-03-15' },
    { id: '2', name: 'Yasmina Fassi', email: 'yasmina@example.com', phone: '+212 6 44 55 66 77', location: 'Rabat', source: 'Referral', status: 'Contacted', createdAt: '2024-03-14' },
    { id: '3', name: 'Omar Belhaj', email: 'omar@example.com', phone: '+212 6 88 99 00 11', location: 'Marrakech', source: 'Social Media', status: 'Scheduled', createdAt: '2024-03-13' },
    { id: '4', name: 'Nour El Amine', email: 'nour@example.com', phone: '+212 6 22 33 44 55', location: 'Fès', source: 'Website', status: 'New', createdAt: '2024-03-12' },
    { id: '5', name: 'Karim Naji', email: 'karim@example.com', phone: '+212 6 66 77 88 99', location: 'Tangier', source: 'LinkedIn', status: 'Contacted', createdAt: '2024-03-11' },
  ]

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#111111]">Leads</h1>
          <p className="text-sm text-[#858585]">Manage potential students and their enquiry status.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111111] text-white text-xs font-semibold hover:bg-black transition-all shadow-sm">
            <UserPlus size={16} /> Add Lead
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-[#EAEAEA] shadow-sm">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-6">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-[#858585]" />
            <input
              type="text"
              placeholder="Search leads..."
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
                <th className="pb-3 font-medium">Lead Name</th>
                <th className="pb-3 font-medium">Contact</th>
                <th className="pb-3 font-medium">Location</th>
                <th className="pb-3 font-medium">Source</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Created</th>
                <th className="pb-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAEAEA] text-sm">
              {mockLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-[#FAFAF8]/60 transition-colors">
                  <td className="py-3.5 font-medium text-[#111111]">{lead.name}</td>
                  <td className="py-3.5">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-1.5 text-xs text-[#858585]">
                        <Mail size={12} /> {lead.email}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-[#858585]">
                        <Phone size={12} /> {lead.phone}
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5">
                    <div className="flex items-center gap-1.5 text-xs text-[#858585]">
                      <MapPin size={12} /> {lead.location}
                    </div>
                  </td>
                  <td className="py-3.5">
                    <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-[#FAFAF8] text-[#111111] border border-[#EAEAEA]">
                      {lead.source}
                    </span>
                  </td>
                  <td className="py-3.5">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                        lead.status === 'New' ? 'bg-rose-50 text-rose-700' :
                        lead.status === 'Contacted' ? 'bg-amber-50 text-amber-700' :
                        'bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          lead.status === 'New' ? 'bg-rose-500' :
                          lead.status === 'Contacted' ? 'bg-amber-500' :
                          'bg-emerald-500'
                        }`}
                      ></span>
                      {lead.status}
                    </span>
                  </td>
                  <td className="py-3.5 text-[#858585] text-xs">{lead.createdAt}</td>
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
          <span>5 leads generated this month</span>
          <div className="flex items-center gap-2">
            <button disabled className="px-3 py-1.5 rounded-lg border border-[#EAEAEA] bg-[#FAFAF8] text-[#858585] opacity-50 cursor-not-allowed font-medium">Previous</button>
            <button disabled className="px-3 py-1.5 rounded-lg border border-[#EAEAEA] bg-[#FAFAF8] text-[#858585] opacity-50 cursor-not-allowed font-medium">Next</button>
          </div>
        </div>
      </div>
    </div>
  )
}
