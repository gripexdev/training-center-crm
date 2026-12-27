import React, { useState } from 'react'
import { DataTable, type Column } from './shared/DataTable'
import { StatusBadge } from './shared/StatusBadge'
import { ActionButton } from './shared/ActionButton'
import { EnrollmentForm } from './EnrollmentForm'
import { useApi } from '../hooks/useApi'
import type { Enrollment, Student } from '../types'

interface CourseSimple {
  id: number
  title: string
}

interface GroupSimple {
  id: number
  name: string
}

export const EnrollmentTable: React.FC = () => {
  const { data, loading, error, refetch } = useApi<Enrollment[]>('/api/enrollments')
  const { data: studentsData } = useApi<Student[]>('/api/students')
  const { data: coursesData } = useApi<CourseSimple[]>('/api/courses')
  const { data: groupsData } = useApi<GroupSimple[]>('/api/groups')
  const [formOpen, setFormOpen] = useState(false)
  const [selectedEnrollment, setSelectedEnrollment] = useState<Enrollment | null>(null)

  const handleAdd = () => {
    setSelectedEnrollment(null)
    setFormOpen(true)
  }

  const handleEdit = (enrollment: Enrollment) => {
    setSelectedEnrollment(enrollment)
    setFormOpen(true)
  }

  const handleDelete = async (enrollment: Enrollment) => {
    if (window.confirm(`Are you sure you want to delete enrollment #${enrollment.id}?`)) {
      await fetch(`/api/enrollments/${enrollment.id}`, { method: 'DELETE' })
      refetch()
    }
  }

  const handleSubmit = async (enrollmentData: Partial<Enrollment>) => {
    const url = selectedEnrollment ? `/api/enrollments/${selectedEnrollment.id}` : '/api/enrollments'
    const method = selectedEnrollment ? 'PUT' : 'POST'

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(enrollmentData)
    })
    setFormOpen(false)
    refetch()
  }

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
    <>
      <DataTable<Enrollment>
        columns={columns}
        data={data || []}
        searchPlaceholder="Search by student, course..."
        actions={(enrollment) => (
          <>
            <ActionButton type="edit" onClick={() => handleEdit(enrollment)} />
            <ActionButton type="delete" onClick={() => handleDelete(enrollment)} />
          </>
        )}
        onAdd={handleAdd}
        addButtonText="Add Enrollment"
        title="Enrollments"
        subtitle="View and manage student course enrollments."
      />
      <EnrollmentForm
        open={formOpen}
        onOpenChange={setFormOpen}
        enrollment={selectedEnrollment}
        students={studentsData || []}
        courses={coursesData || []}
        groups={groupsData || []}
        onSubmit={handleSubmit}
      />
    </>
  )
}