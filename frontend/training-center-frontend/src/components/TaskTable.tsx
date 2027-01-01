import React, { useState, useCallback } from 'react'
import { DataTable, type Column } from './shared/DataTable'
import { StatusBadge } from './shared/StatusBadge'
import { ActionButton } from './shared/ActionButton'
import { usePaginatedApi } from '../hooks/usePaginatedApi'
import { TaskForm } from './TaskForm'
import type { Task, Student } from '../types'
import { useApi } from '../hooks/useApi'
import { useAuth } from './AuthContext'

export const TaskTable: React.FC = () => {
  const { data, loading, error, totalElements, totalPages, currentPage, pageSize, fetchData, refetch } = usePaginatedApi<Task>('/api/tasks')
  const { data: studentsData } = useApi<Student[]>('/api/students')
  const { token } = useAuth()
  const [formOpen, setFormOpen] = useState(false)
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)

  const handleAdd = useCallback(() => {
    setSelectedTask(null)
    setFormOpen(true)
  }, [])

  const handleEdit = useCallback((task: Task) => {
    setSelectedTask(task)
    setFormOpen(true)
  }, [])

  const handleDelete = useCallback(async (task: Task) => {
    if (!token) return
    if (window.confirm(`Are you sure you want to delete "${task.title}"?`)) {
      try {
        const response = await fetch(`/api/tasks/${task.id}`, {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${token}` }
        })
        if (!response.ok) throw new Error('Failed to delete task')
        refetch()
      } catch (e) {
        console.error('Error deleting task:', e)
      }
    }
  }, [token, refetch])

  const handleSubmit = async (taskData: Partial<Task>) => {
    if (!token) return
    try {
      const url = selectedTask ? `/api/tasks/${selectedTask.id}` : '/api/tasks'
      const method = selectedTask ? 'PUT' : 'POST'

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(taskData)
      })

      if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'Failed to save task' }))
        throw new Error(error.message || 'Failed to save task')
      }
      setFormOpen(false)
      setSelectedTask(null)
      refetch()
    } catch (e) {
      console.error('Error saving task:', e)
    }
  }

  const handlePageChange = useCallback((page: number) => {
    fetchData({ page, size: pageSize, search: '' })
  }, [fetchData, pageSize])

  const handleSearch = useCallback((search: string) => {
    fetchData({ page: 0, size: pageSize, search })
  }, [fetchData, pageSize])

  if (loading) {
    return (
      <div className="text-center py-8 text-secondary" role="status" aria-live="polite">
        <span className="spinner mr-2" aria-hidden="true">⟳</span>
        Loading tasks...
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-8" role="alert">
        <p className="text-error mb-2 font-medium">Failed to load tasks</p>
        <p className="text-xs text-secondary mb-4">{error}</p>
      </div>
    )
  }

  const columns: Column<Task>[] = [
    { key: 'id', header: 'ID', sortable: true },
    { key: 'title', header: 'Task', sortable: true },
    {
      key: 'priority',
      header: 'Priority',
      sortable: true,
      render: (value) => <StatusBadge status={value || 'MEDIUM'} type={value?.toLowerCase() as any} />,
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value) => <StatusBadge status={value || 'OPEN'} />,
    },
    { key: 'dueDate', header: 'Due Date', sortable: true },
  ]

  return (
    <>
      <DataTable<Task>
        columns={columns}
        data={data || []}
        totalElements={totalElements}
        totalPages={totalPages}
        currentPage={currentPage}
        pageSizeProp={pageSize}
        onPageChange={handlePageChange}
        onSearch={handleSearch}
        searchPlaceholder="Search by task, assignee..."
        searchKeys={['title', 'description', 'status', 'priority']}
        actions={(task) => (
          <>
            <ActionButton type="edit" onClick={() => handleEdit(task)} />
            <ActionButton type="delete" onClick={() => handleDelete(task)} />
          </>
        )}
        onAdd={handleAdd}
        addButtonText="Add Task"
        title="Tasks"
        subtitle="View and manage training tasks and assignments."
      />
      <TaskForm
        open={formOpen}
        onOpenChange={setFormOpen}
        task={selectedTask}
        students={studentsData || []}
        onSubmit={handleSubmit}
      />
    </>
  )
}