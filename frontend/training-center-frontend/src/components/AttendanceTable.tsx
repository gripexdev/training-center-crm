import React, { useState } from 'react'
import { DataTable, type Column } from './shared/DataTable'
import { StatusBadge } from './shared/StatusBadge'
import { ActionButton } from './shared/ActionButton'
import { AttendanceForm } from './AttendanceForm'
import { useApi } from '../hooks/useApi'
import type { Attendance, Student, Group } from '../types'
import { useAuth } from './AuthContext'

export const AttendanceTable: React.FC = () => {
  const { data, loading, error, refetch } = useApi<Attendance[]>('/api/attendance')
  const { data: studentsData } = useApi<Student[]>('/api/students')
  const { data: groupsData } = useApi<Group[]>('/api/groups')
  const { token } = useAuth()
  const [formOpen, setFormOpen] = useState(false)
  const [selectedAttendance, setSelectedAttendance] = useState<Attendance | null>(null)

  const handleAdd = () => {
    setSelectedAttendance(null)
    setFormOpen(true)
  }

  const handleEdit = (attendance: Attendance) => {
    setSelectedAttendance(attendance)
    setFormOpen(true)
  }

  const handleSubmit = async (attendanceData: Partial<Attendance>) => {
    if (!token) return
    try {
      const url = selectedAttendance ? `/api/attendance/${selectedAttendance.id}` : '/api/attendance'
      const method = selectedAttendance ? 'PUT' : 'POST'

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(attendanceData)
      })

      if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'Failed to save attendance' }))
        throw new Error(error.message || 'Failed to save attendance')
      }
      setFormOpen(false)
      setSelectedAttendance(null)
      refetch()
    } catch (e) {
      console.error('Error saving attendance:', e)
    }
  }

  const columns: Column<Attendance>[] = [
    { key: 'id', header: 'ID', sortable: true },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value) => <StatusBadge status={value || 'PRESENT'} />,
    },
    { key: 'createdAt', header: 'Date Recorded', sortable: true },
  ]

  if (loading) {
    return <div className="text-center py-8">Loading attendance records...</div>
  }

  if (error) {
    return <div className="text-center py-8 text-error">Error: {error}</div>
  }

  return (
    <>
      <DataTable<Attendance>
        columns={columns}
        data={data || []}
        searchPlaceholder="Search by student ID, status..."
        searchKeys={['id', 'status', 'createdAt']}
        pageSize={20}
        actions={(attendance) => (
          <>
            <ActionButton type="edit" onClick={() => handleEdit(attendance)} />
          </>
        )}
        onAdd={handleAdd}
        addButtonText="Mark Attendance"
        title="Attendance Records"
        subtitle="View and manage student attendance records."
      />
      <AttendanceForm
        open={formOpen}
        onOpenChange={setFormOpen}
        attendance={selectedAttendance}
        students={studentsData || []}
        groups={groupsData || []}
        onSubmit={handleSubmit}
      />
    </>
  )
}