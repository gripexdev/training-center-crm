import React from 'react'
import { FileDown, Download, Search, Filter, BarChart3 } from 'lucide-react'

export const ReportsTable: React.FC = () => {
  const mockReports = [
    { id: '1', title: 'Student Enrollment Report', category: 'Analytics', records: '482 students', lastUpdated: '2024-03-15', format: 'PDF' },
    { id: '2', title: 'Revenue Summary Q1', category: 'Financial', records: '12,750.00 MAD', lastUpdated: '2024-03-14', format: 'Excel' },
    { id: '3', title: 'Course Completion Rates', category: 'Analytics', records: '24 courses', lastUpdated: '2024-03-13', format: 'CSV' },
    { id: '4', title: 'Instructor Performance', category: 'HR', records: '15 instructors', lastUpdated: '2024-03-12', format: 'PDF' },
    { id: '5', title: 'Attendance Overview', category: 'Analytics', records: '3,200 sessions', lastUpdated: '2024-03-11', format: 'Excel' },
  ]

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#111111]">Analytics & Reports</h1>
          <p className="text-sm text-[#858585]">Generate insights, track KPIs, and export detailed reports.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#EAEAEA] bg-white text-[#111111] text-xs font-semibold hover:bg-[#FAFAF8] transition-all shadow-sm">
            <FileDown size={16} /> Generate Report
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-[#EAEAEA] shadow-sm">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-6">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-[#858585]" />
            <input
              type="text"
              placeholder="Search reports..."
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
                <th className="pb-3 font-medium">Report Title</th>
                <th className="pb-3 font-medium">Category</th>
                <th className="pb-3 font-medium">Data Size</th>
                <th className="pb-3 font-medium">Format</th>
                <th className="pb-3 font-medium">Last Updated</th>
                <th className="pb-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAEAEA] text-sm">
              {mockReports.map((report) => (
                <tr key={report.id} className="hover:bg-[#FAFAF8]/60 transition-colors">
                  <td className="py-3.5 font-medium text-[#111111]">{report.title}</td>
                  <td className="py-3.5">
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#111111]">
                      <BarChart3 size={12} className="text-[#858585]" />
                      {report.category}
                    </span>
                  </td>
                  <td className="py-3.5 text-[#858585]">{report.records}</td>
                  <td className="py-3.5">
                    <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-[#FAFAF8] text-[#111111] border border-[#EAEAEA]">
                      {report.format}
                    </span>
                  </td>
                  <td className="py-3.5 text-[#858585] text-xs">{report.lastUpdated}</td>
                  <td className="py-3.5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-1.5 text-[#858585] hover:text-[#111111] hover:bg-[#FAFAF8] rounded-lg transition-all">
                        <Download size={16} />
                      </button>
                      <button className="p-1.5 text-[#858585] hover:text-[#111111] hover:bg-[#FAFAF8] rounded-lg transition-all">
                        <FileDown size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between pt-4 mt-4 border-t border-[#EAEAEA] text-xs text-[#858585]">
          <span>5 reports available</span>
          <div className="flex items-center gap-2">
            <button disabled className="px-3 py-1.5 rounded-lg border border-[#EAEAEA] bg-[#FAFAF8] text-[#858585] opacity-50 cursor-not-allowed font-medium">Previous</button>
            <button disabled className="px-3 py-1.5 rounded-lg border border-[#EAEAEA] bg-[#FAFAF8] text-[#858585] opacity-50 cursor-not-allowed font-medium">Next</button>
          </div>
        </div>
      </div>
    </div>
  )
}