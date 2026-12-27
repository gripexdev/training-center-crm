import React from 'react'
import { BarChart3 } from 'lucide-react'
import { SecondaryActionButton } from './shared/ActionButton'

// Report interface - for analytics reports
export interface Report {
  id: number
  title: string
  category: string
  records: number
  lastUpdated: string
  format: string
  generatedBy?: string
  createdAt?: string
}

export const ReportsTable: React.FC = () => {
  const [reports, setReports] = React.useState<Report[]>([])
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    // Reports are generated via backend analytics, not direct API
    const mockReports: Report[] = [
      { id: 1, title: 'Monthly Revenue Report', category: 'Financial', records: 42, lastUpdated: '2026-12-20', format: 'PDF' },
      { id: 2, title: 'Attendance Analytics', category: 'Academic', records: 156, lastUpdated: '2026-12-19', format: 'CSV' },
      { id: 3, title: 'Enrollment Trends', category: 'Academic', records: 89, lastUpdated: '2026-12-18', format: 'PDF' },
    ]
    setReports(mockReports)
    setLoading(false)
  }, [])

  if (loading) {
    return <div className="text-center py-8">Loading reports...</div>
  }

  return (
    <div className="space-y-6">
      {/* Header with title and actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#111111]">Analytics & Reports</h1>
          <p className="text-sm text-[#858585]">Generate insights, track KPIs, and export detailed reports.</p>
        </div>
        <SecondaryActionButton
          type="download"
          label="Generate Report"
          onClick={() => console.log('Generate new report')}
        />
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-2xl p-6 border border-[#EAEAEA] shadow-sm">
        {/* Controls / Filter Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-6">
          <div className="relative w-full sm:w-80">
            <BarChart3 className="absolute left-3.5 top-2.5 w-4 h-4 text-[#858585]" />
            <input
              type="text"
              placeholder="Search reports..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-[#EAEAEA] bg-[#FAFAF8] text-xs text-[#111111] outline-none focus:border-[#111111] transition-colors"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#EAEAEA] text-xs font-semibold text-[#858585] uppercase tracking-wider">
                <th className="pb-3 font-medium">Report Title</th>
                <th className="pb-3 font-medium">Category</th>
                <th className="pb-3 font-medium">Records</th>
                <th className="pb-3 font-medium">Format</th>
                <th className="pb-3 font-medium">Last Updated</th>
                <th className="pb-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAEAEA] text-sm">
              {reports.map((report) => (
                <tr key={report.id} className="hover:bg-[#FAFAF8]/60 transition-colors">
                  <td className="py-3.5 font-medium text-[#111111]">{report.title}</td>
                  <td className="py-3.5 text-[#858585]">{report.category}</td>
                  <td className="py-3.5 text-[#858585]">{report.records}</td>
                  <td className="py-3.5 text-[#858585]">{report.format}</td>
                  <td className="py-3.5 text-[#858585]">{report.lastUpdated}</td>
                  <td className="py-3.5 text-right">
                    <SecondaryActionButton
                      type="download"
                      label="Export"
                      onClick={() => console.log('Export report', report.id)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 mt-4 border-t border-[#EAEAEA] text-xs text-[#858585]">
          <span>{reports.length} reports available</span>
          <div className="flex items-center gap-2">
            <button disabled className="px-3 py-1.5 rounded-lg border border-[#EAEAEA] bg-[#FAFAF8] text-[#858585] opacity-50 cursor-not-allowed font-medium">
              Previous
            </button>
            <button disabled className="px-3 py-1.5 rounded-lg border border-[#EAEAEA] bg-[#FAFAF8] text-[#858585] opacity-50 cursor-not-allowed font-medium">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}