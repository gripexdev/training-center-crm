import React, { useState, useCallback } from 'react'
import { DataTable, type Column } from './shared/DataTable'
import { StatusBadge } from './shared/StatusBadge'
import { ActionButton } from './shared/ActionButton'
import { EnrollmentForm } from './EnrollmentForm'
import { usePaginatedApi } from '../hooks/usePaginatedApi'
import { useApi } from '../hooks/useApi'
import type { Enrollment, Student } from '../types'
import { useAuth } from './AuthContext'
import { Button } from './ui/button'

interface CourseSimple {
  id: number
  title: string
}

interface GroupSimple {
  id: number
  name: string
}

export const EnrollmentTable: React.FC = () => {
  const { data, loading, error, totalElements, totalPages, currentPage, pageSize, fetchData, refetch } = usePaginatedApi<Enrollment>('/api/enrollments')
  const { data: students } = useApi<Student[]>('/api/students')
  const { data: courses } = useApi<CourseSimple[]>('/api/courses')
  const { data: groups } = useApi<GroupSimple[]>('/api/groups')
  const { token } = useAuth()
  const [formOpen, setFormOpen] = useState(false)
  const [selectedEnrollment, setSelectedEnrollment] = useState<Enrollment | null>(null)

  const handleAdd = useCallback(() => {
    setSelectedEnrollment(null)
    setFormOpen(true)
  }, [])

  const handleEdit = useCallback((enrollment: Enrollment) => {
    setSelectedEnrollment(enrollment)
    setFormOpen(true)
  }, [])

  const handleDelete = async (enrollment: Enrollment) => {
    if (!token) return
    if (window.confirm(`Are you sure you want to delete enrollment #${enrollment.id}?`)) {
      try {
        const response = await fetch(`/api/enrollments/${enrollment.id}`, {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${token}` }
        })
        if (!response.ok) throw new Error('Failed to delete enrollment')
        refetch()
      } catch (e) {
        console.error('Error deleting enrollment:', e)
      }
    }
  }

  const handleSubmit = async (enrollmentData: Partial<Enrollment>) => {
    if (!token) return
    try {
      const url = selectedEnrollment ? `/api/enrollments/${selectedEnrollment.id}` : '/api/enrollments'
      const method = selectedEnrollment ? 'PUT' : 'POST'

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(enrollmentData)
      })

      if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'Failed to save enrollment' }))
        throw new Error(error.message || 'Failed to save enrollment')
      }
      setFormOpen(false)
      setSelectedEnrollment(null)
      refetch()
    } catch (e) {
      console.error('Error saving enrollment:', e)
    }
  }

  const handlePageChange = useCallback((page: number) => {
    fetchData({ page, size: pageSize, search: '' })
  }, [fetchData, pageSize])

  const handleSearch = useCallback((query: string) => {
    fetchData({ page: 0, size: pageSize, search: query })
  }, [fetchData, pageSize])

  if (loading) {
    return (
      <div className="text-center py-8 text-secondary" role="status" aria-live="polite">
        <span className="spinner mr-2" aria-hidden="true">⟳</span>
        Loading enrollments...
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-8" role="alert">
        <p className="text-error mb-2 font-medium">Failed to load enrollments</p>
        <p className="text-xs text-secondary mb-4">{error}</p>
        <Button onClick={() => refetch()} variant="outline">
          Try Again
        </Button>
      </div>
    )
  }

  const columns: Column<Enrollment>[] = [
    { key: 'id', header: 'Enrollment ID', sortable: true },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (_value, row) => <StatusBadge status={row.status || 'ACTIVE'} />,
    },
    {
      key: 'paidFeesMad',
      header: 'Paid (MAD)',
      sortable: true,
      render: (value) => `${value?.toLocaleString() || '0'} MAD`,
    },
    {
      key: 'remainingFeesMad',
      header: 'Remaining (MAD)',
      sortable: true,
      render: (value) => `${value?.toLocaleString() || '0'} MAD`,
    },
    { key: 'enrollmentDate', header: 'Enrolled', sortable: true },
  ]

  return (
    <>
      <DataTable<Enrollment>
        columns={columns}
        data={data || []}
        totalElements={totalElements}
        totalPages={totalPages}
        currentPage={currentPage}
        pageSizeProp={pageSize}
        onPageChange={handlePageChange}
        onSearch={handleSearch}
        searchPlaceholder="Search by enrollment ID, status..."
        searchKeys={['id', 'status', 'enrollmentDate', 'paidFeesMad', 'remainingFeesMad']}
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
        students={students || []}
        courses={courses || []}
        groups={groups || []}
        onSubmit={handleSubmit}
      />
    </>
  )
}