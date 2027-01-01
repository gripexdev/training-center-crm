import React, { useState, useCallback } from 'react'
import { DataTable, type Column } from './shared/DataTable'
import { StatusBadge } from './shared/StatusBadge'
import { ActionButton } from './shared/ActionButton'
import { usePaginatedApi } from '../hooks/usePaginatedApi'
import { CourseForm } from './CourseForm'
import type { Course } from '../types'
import { useAuth } from './AuthContext'
import { Button } from './ui/button'

export const CourseTable: React.FC = () => {
  const { data, loading, error, totalElements, totalPages, currentPage, pageSize, fetchData, refetch } = usePaginatedApi<Course>('/api/courses')
  const { token } = useAuth()
  const [formOpen, setFormOpen] = useState(false)
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null)

  const handleAdd = useCallback(() => {
    setSelectedCourse(null)
    setFormOpen(true)
  }, [])

  const handleEdit = useCallback((course: Course) => {
    setSelectedCourse(course)
    setFormOpen(true)
  }, [])

  const handleDelete = async (course: Course) => {
    if (!token) return
    if (window.confirm(`Are you sure you want to delete "${course.title}"?`)) {
      try {
        const response = await fetch(`/api/courses/${course.id}`, {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${token}` }
        })
        if (!response.ok) throw new Error('Failed to delete course')
        refetch()
      } catch (e) {
        console.error('Error deleting course:', e)
      }
    }
  }

  const handleSubmit = async (courseData: Partial<Course>) => {
    if (!token) return
    try {
      const url = selectedCourse ? `/api/courses/${selectedCourse.id}` : '/api/courses'
      const method = selectedCourse ? 'PUT' : 'POST'

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(courseData)
      })

      if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'Failed to save course' }))
        throw new Error(error.message || 'Failed to save course')
      }
      setFormOpen(false)
      setSelectedCourse(null)
      refetch()
    } catch (e) {
      console.error('Error saving course:', e)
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
        Loading courses...
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-8" role="alert">
        <p className="text-error mb-2 font-medium">Failed to load courses</p>
        <p className="text-xs text-secondary mb-4">{error}</p>
        <Button onClick={() => refetch()} variant="outline">
          Try Again
        </Button>
      </div>
    )
  }

  const columns: Column<Course>[] = [
    { key: 'title', header: 'Course', sortable: true },
    { key: 'category', header: 'Category', sortable: true },
    { key: 'level', header: 'Level', sortable: true },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value) => <StatusBadge status={value || 'Unknown'} />,
    },
    {
      key: 'priceMad',
      header: 'Price',
      sortable: true,
      render: (_, row) => `${row.priceMad?.toLocaleString() || '0'} MAD`,
    },
    {
      key: 'currentEnrollment',
      header: 'Enrollment',
      sortable: true,
      render: (_, row) => `${row.currentEnrollment || 0}/${row.capacity || 0}`,
    },
  ]

  return (
    <>
      <DataTable<Course>
        columns={columns}
        data={data || []}
        totalElements={totalElements}
        totalPages={totalPages}
        currentPage={currentPage}
        pageSizeProp={pageSize}
        onPageChange={handlePageChange}
        onSearch={handleSearch}
        searchPlaceholder="Search by course, category..."
        searchKeys={['title', 'category', 'level', 'status', 'priceMad', 'currentEnrollment', 'capacity']}
        actions={(course) => (
          <>
            <ActionButton type="edit" onClick={() => handleEdit(course)} />
            <ActionButton type="delete" onClick={() => handleDelete(course)} />
          </>
        )}
        onAdd={handleAdd}
        addButtonText="Add Course"
        title="Course Management"
        subtitle="View and manage training courses, levels, and schedules."
      />
      <CourseForm
        open={formOpen}
        onOpenChange={setFormOpen}
        course={selectedCourse}
        onSubmit={handleSubmit}
      />
    </>
  )
}