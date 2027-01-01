import React from 'react'
import { DataTable, type Column } from './shared/DataTable'
import { SecondaryActionButton } from './shared/ActionButton'
import { ActionButton } from './shared/ActionButton'
import { useApi } from '../hooks/useApi'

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
  const { data, loading, error } = useApi<Report[]>('/api/reports')

  const columns: Column<Report>[] = [
    { key: 'title', header: 'Report Title', sortable: true },
    { key: 'category', header: 'Category', sortable: true },
    { key: 'records', header: 'Records', sortable: true },
    { key: 'format', header: 'Format', sortable: true },
    { key: 'lastUpdated', header: 'Last Updated', sortable: true },
  ]

  if (loading) {
    return <div className="text-center py-8">Loading reports...</div>
  }

  if (error) {
    return <div className="text-center py-8 text-error">Error: {error}</div>
  }

  return (
    <div className="space-y-6">
      {/* Header with title and actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Analytics & Reports</h1>
          <p className="text-sm text-secondary">Generate insights, track KPIs, and export detailed reports.</p>
        </div>
        <SecondaryActionButton
          type="download"
          label="Generate Report"
          onClick={() => console.log('Generate new report')}
        />
      </div>

      <DataTable<Report>
        columns={columns}
        data={data || []}
        searchKeys={['title', 'category', 'format']}
        searchPlaceholder="Search by report title, category, format..."
        actions={(report) => (
          <>
            <ActionButton type="edit" onClick={() => console.log('Edit report', report.id)} />
            <ActionButton type="delete" onClick={() => console.log('Delete report', report.id)} />
          </>
        )}
        onAdd={() => console.log('Add new report')}
        addButtonText="Add Report"
        title="Analytics & Reports"
        subtitle="Generate insights, track KPIs, and export detailed reports."
      />
    </div>
  )
}