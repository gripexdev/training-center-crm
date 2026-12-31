import React, { useState } from 'react'
import { DataTable, type Column } from './shared/DataTable'
import { StatusBadge } from './shared/StatusBadge'
import { ActionButton } from './shared/ActionButton'
import { useApi } from '../hooks/useApi'
import { useAuth } from './AuthContext'
import { StudentForm } from './StudentForm'
import type { Student } from '../types'

export const StudentTable: React.FC = () => {
  const { data, loading, error, refetch } = useApi<Student[]>('/api/students')
  const { token } = useAuth()
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<Student | null>(null)

  const columns: Column<Student>[] = [
    {
      key: 'id',
      header: 'Name',
      render: (_, row) => (
        <span className="font-medium text-foreground">
          {row.firstName} {row.lastName}
        </span>
      ),
    },
    { key: 'email', header: 'Email' },
    { key: 'phone', header: 'Phone' },
    { key: 'city', header: 'City' },
    { key: 'level', header: 'Level' },
    {
      key: 'status',
      header: 'Status',
      render: (value) => <StatusBadge status={value || 'Unknown'} />,
    },
  ]

  const handleAdd = () => {
    setEditing(null)
    setFormOpen(true)
  }

  const handleEdit = (student: Student) => {
    setEditing(student)
    setFormOpen(true)
  }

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

  if (loading) {
    return <div className="text-center py-8">Loading students...</div>
  }

  if (error) {
    return <div className="text-center py-8 text-red-600">Error: {error}</div>
  }

  return (
    <>
      <DataTable<Student>
        columns={columns}
        data={data || []}
        searchPlaceholder="Search by name, email..."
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