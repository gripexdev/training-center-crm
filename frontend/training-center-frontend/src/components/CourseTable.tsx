import React, { useState } from 'react'
import { DataTable, type Column } from './shared/DataTable'
import { StatusBadge } from './shared/StatusBadge'
import { ActionButton } from './shared/ActionButton'
import { CourseForm } from './CourseForm'
import type { Course } from '../types'
import { useApi } from '../hooks/useApi'
import { useAuth } from './AuthContext'

export const CourseTable: React.FC = () => {
  const { data, loading, error, refetch } = useApi<Course[]>('/api/courses')
  const { token } = useAuth()
  const [formOpen, setFormOpen] = useState(false)
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null)

  const handleAdd = () => {
    setSelectedCourse(null)
    setFormOpen(true)
  }

  const handleEdit = (course: Course) => {
    setSelectedCourse(course)
    setFormOpen(true)
  }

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

  if (loading) {
    return <div className="text-center py-8">Loading courses...</div>
  }

  if (error) {
    return <div className="text-center py-8 text-error">Error: {error}</div>
  }

  return (
    <>
      <DataTable<Course>
        columns={columns}
        data={data || []}
        searchPlaceholder="Search by course title..."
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