import React, { useState } from 'react'
import { DataTable, type Column } from './shared/DataTable'
import { StatusBadge } from './shared/StatusBadge'
import { ActionButton } from './shared/ActionButton'
import { CourseForm } from './CourseForm'
import type { Course } from '../types'
import { useApi } from '../hooks/useApi'

export const CourseTable: React.FC = () => {
  const { data, loading, error, refetch } = useApi<Course[]>('/api/courses')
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
    if (window.confirm(`Are you sure you want to delete "${course.title}"?`)) {
      await fetch(`/api/courses/${course.id}`, { method: 'DELETE' })
      refetch()
    }
  }

  const handleSubmit = async (courseData: Partial<Course>) => {
    const url = selectedCourse ? `/api/courses/${selectedCourse.id}` : '/api/courses'
    const method = selectedCourse ? 'PUT' : 'POST'

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(courseData)
    })
    setFormOpen(false)
    refetch()
  }

  const columns: Column<Course>[] = [
    { key: 'title', header: 'Course' },
    { key: 'category', header: 'Category' },
    { key: 'level', header: 'Level' },
    {
      key: 'status',
      header: 'Status',
      render: (value) => <StatusBadge status={value || 'Unknown'} />,
    },
    {
      key: 'priceMad',
      header: 'Price',
      render: (_, row) => `${row.priceMad?.toLocaleString() || '0'} MAD`,
    },
    {
      key: 'currentEnrollment',
      header: 'Enrollment',
      render: (_, row) => `${row.currentEnrollment || 0}/${row.capacity || 0}`,
    },
  ]

  if (loading) {
    return <div className="text-center py-8">Loading courses...</div>
  }

  if (error) {
    return <div className="text-center py-8 text-red-600">Error: {error}</div>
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