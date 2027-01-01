import React, { useState, useCallback } from 'react'
import { DataTable, type Column } from './shared/DataTable'
import { StatusBadge } from './shared/StatusBadge'
import { ActionButton } from './shared/ActionButton'
import { usePaginatedApi } from '../hooks/usePaginatedApi'
import { useAuth } from './AuthContext'
import { StudentForm } from './StudentForm'
import type { Student } from '../types'
import { Button } from './ui/button'

export const StudentTable: React.FC = () => {
  const { data, loading, error, totalElements, totalPages, currentPage, pageSize, fetchData, refetch } = usePaginatedApi<Student>('/api/students')
  const { token } = useAuth()
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<Student | null>(null)

  const columns: Column<Student>[] = [
    {
      key: 'id',
      header: 'Name',
      sortable: true,
      render: (_, row) => (
        <span className="font-medium text-foreground">
          {row.firstName} {row.lastName}
        </span>
      ),
    },
    { key: 'email', header: 'Email', sortable: true },
    { key: 'phone', header: 'Phone', sortable: true },
    { key: 'city', header: 'City', sortable: true },
    { key: 'level', header: 'Level', sortable: true },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value) => <StatusBadge status={value || 'Unknown'} />,
    },
  ]

  const handleAdd = useCallback(() => {
    setEditing(null)
    setFormOpen(true)
  }, [])

  const handleEdit = useCallback((student: Student) => {
    setEditing(student)
    setFormOpen(true)
  }, [])

  const handleDelete = async (student: Student) => {
    if (window.confirm(`Are you sure you want to delete "${student.firstName} ${student.lastName}"?`)) {
      if (!token) return
      try {
        const response = await fetch(`/api/students/${student.id}`, {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${token}` }
        })
        if (response.ok) {
          refetch()
        }
      } catch (e) {
        console.error('Error deleting student:', e)
      }
    }
  }

  const handleSubmit = async (studentData: Partial<Student>) => {
    if (!token) return

    try {
      const url = editing ? `/api/students/${editing.id}` : '/api/students'
      const method = editing ? 'PUT' : 'POST'

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(studentData)
      })

      if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'Failed to save student' }))
        throw new Error(error.message || 'Failed to save student')
      }
      setFormOpen(false)
      setEditing(null)
      refetch()
    } catch (e) {
      console.error('Error saving student:', e)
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
        Loading students...
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-8" role="alert">
        <p className="text-error mb-2 font-medium">Failed to load students</p>
        <p className="text-xs text-secondary mb-4">{error}</p>
        <Button onClick={() => refetch()} variant="outline">
          Try Again
        </Button>
      </div>
    )
  }

  return (
    <>
      <DataTable<Student>
        columns={columns}
        data={data || []}
        totalElements={totalElements}
        totalPages={totalPages}
        currentPage={currentPage}
        pageSizeProp={pageSize}
        onPageChange={handlePageChange}
        onSearch={handleSearch}
        searchPlaceholder="Search by name, email..."
        searchKeys={['id', 'firstName', 'lastName', 'email', 'phone', 'city', 'level', 'status', 'gender', 'address', 'country', 'registrationDate']}
        actions={(student) => (
          <>
            <ActionButton type="edit" onClick={() => handleEdit(student)} />
            <ActionButton type="delete" onClick={() => handleDelete(student)} />
          </>
        )}
        onAdd={handleAdd}
        addButtonText="Add Student"
        title="Student Directory"
        subtitle="Manage registered students, view contact details and enrollment statuses."
      />
      <StudentForm
        open={formOpen}
        onOpenChange={setFormOpen}
        student={editing}
        onSubmit={handleSubmit}
      />
    </>
  )
}