import React, { useState } from 'react'
import { DataTable, type Column } from './shared/DataTable'
import { StatusBadge } from './shared/StatusBadge'
import { ActionButton } from './shared/ActionButton'
import { useApi } from '../hooks/useApi'
import { StudentForm } from './StudentForm'

// Student interface - maps to backend Student entity
export interface Student {
  id: number
  firstName: string
  lastName: string
  email: string
  phone: string
  city?: string
  address?: string
  level: string
  status: string
  registrationDate?: string
  gender?: string
  profilePhotoUrl?: string
  dateOfBirth?: string
  emergencyContactName?: string
  emergencyContactPhone?: string
  notes?: string
  parentContactName?: string
  parentContactPhone?: string
  nationalId?: string
  createdAt?: string
  updatedAt?: string
}

export const StudentTable: React.FC = () => {
  const { data, loading, error } = useApi<Student[]>('/api/students')
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<Student | null>(null)

  const columns: Column<Student>[] = [
    {
      key: 'id',
      header: 'Name',
      render: (_, row) => (
        <span className="font-medium text-[#111111]">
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

  if (loading) {
    return <div className="text-center py-8">Loading students...</div>
  }

  if (error) {
    return <div className="text-center py-8 text-red-600">Error: {error}</div>
  }

  if (!data || data.length === 0) {
    return (
      <>
        <DataTable<Student>
          columns={columns}
          data={[]}
          searchPlaceholder="Search by name, email..."
          onAdd={() => setFormOpen(true)}
          addButtonText="Add Student"
          title="Student Directory"
          subtitle="Manage registered students, view contact details and enrollment statuses."
        />
        <StudentForm
          open={formOpen}
          onOpenChange={setFormOpen}
          onSubmit={(d) => console.log('Submit', d)}
        />
      </>
    )
  }

  return (
    <>
      <DataTable<Student>
        columns={columns}
        data={data}
        searchPlaceholder="Search by name, email..."
        actions={(student) => (
          <>
            <ActionButton type="edit" onClick={() => { setEditing(student); setFormOpen(true) }} />
            <ActionButton type="delete" onClick={() => console.log('Delete student', student.id)} />
          </>
        )}
        onAdd={() => setFormOpen(true)}
        addButtonText="Add Student"
        title="Student Directory"
        subtitle="Manage registered students, view contact details and enrollment statuses."
      />
      <StudentForm
        open={formOpen}
        onOpenChange={setFormOpen}
        student={editing}
        onSubmit={(d) => console.log('Submit', d)}
      />
    </>
  )
}