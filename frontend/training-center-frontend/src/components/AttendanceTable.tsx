import React, { useState, useCallback } from 'react'
import { DataTable, type Column } from './shared/DataTable'
import { StatusBadge } from './shared/StatusBadge'
import { ActionButton } from './shared/ActionButton'
import { usePaginatedApi } from '../hooks/usePaginatedApi'
import { AttendanceForm } from './AttendanceForm'
import type { Attendance, Student, Group } from '../types'
import { useApi } from '../hooks/useApi'
import { useAuth } from './AuthContext'
import { Button } from './ui/button'

export const AttendanceTable: React.FC = () => {
  const { data, loading, error, totalElements, totalPages, currentPage, pageSize, fetchData, refetch } = usePaginatedApi<Attendance>('/api/attendance', 20)
  const { data: studentsData } = useApi<Student[]>('/api/students')
  const { data: groupsData } = useApi<Group[]>('/api/groups')
  const { token } = useAuth()
  const [formOpen, setFormOpen] = useState(false)
  const [selectedAttendance, setSelectedAttendance] = useState<Attendance | null>(null)

  const handleAdd = useCallback(() => {
    setSelectedAttendance(null)
    setFormOpen(true)
  }, [])

  const handleEdit = useCallback((attendance: Attendance) => {
    setSelectedAttendance(attendance)
    setFormOpen(true)
  }, [])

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
        Loading attendance records...
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-8" role="alert">
        <p className="text-error mb-2 font-medium">Failed to load attendance records</p>
        <p className="text-xs text-secondary mb-4">{error}</p>
        <Button onClick={() => refetch()} variant="outline">
          Try Again
        </Button>
      </div>
    )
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

  return (
    <>
      <DataTable<Attendance>
        columns={columns}
        data={data || []}
        totalElements={totalElements}
        totalPages={totalPages}
        currentPage={currentPage}
        pageSizeProp={pageSize}
        onPageChange={handlePageChange}
        onSearch={handleSearch}
        searchPlaceholder="Search by student ID, status..."
        searchKeys={['id', 'status', 'createdAt']}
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