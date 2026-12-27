import React from 'react'
import { DataTable, type Column } from './shared/DataTable'
import { StatusBadge } from './shared/StatusBadge'
import { ActionButton } from './shared/ActionButton'
import { useApi } from '../hooks/useApi'

// Enrollment interface - maps to backend Enrollment entity
export interface Enrollment {
  id: number
  studentId: number
  courseId: number
  groupId?: number | null
  enrollmentDate: string
  status: string
  paidFeesMad: number
  remainingFeesMad: number
  installmentPlan?: string
  createdAt?: string
  updatedAt?: string
}

export const EnrollmentTable: React.FC = () => {
  const { data, loading, error } = useApi<Enrollment[]>('/api/enrollments')

  const columns: Column<Enrollment>[] = [
    { key: 'id', header: 'Enrollment ID' },
    {
      key: 'status',
      header: 'Status',
      render: (_value, row) => <StatusBadge status={row.status || 'ACTIVE'} />,
    },
    {
      key: 'paidFeesMad',
      header: 'Paid (MAD)',
      render: (value) => `${value?.toLocaleString() || '0'} MAD`,
    },
    {
      key: 'remainingFeesMad',
      header: 'Remaining (MAD)',
      render: (value) => `${value?.toLocaleString() || '0'} MAD`,
    },
    { key: 'enrollmentDate', header: 'Enrolled' },
  ]

  if (loading) {
    return <div className="text-center py-8">Loading enrollments...</div>
  }

  if (error) {
    return <div className="text-center py-8 text-red-600">Error: {error}</div>
  }

  return (
    <DataTable<Enrollment>
      columns={columns}
      data={data || []}
      searchPlaceholder="Search by student, course..."
      actions={(enrollment) => (
        <>
          <ActionButton type="edit" onClick={() => console.log('Edit enrollment', enrollment.id)} />
          <ActionButton type="delete" onClick={() => console.log('Delete enrollment', enrollment.id)} />
        </>
      )}
      onAdd={() => console.log('Add new enrollment')}
      addButtonText="Add Enrollment"
      title="Enrollments"
      subtitle="View and manage student course enrollments."
    />
  )
}