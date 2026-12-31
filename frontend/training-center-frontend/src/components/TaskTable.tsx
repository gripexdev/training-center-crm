import React, { useState } from 'react'
import { DataTable, type Column } from './shared/DataTable'
import { StatusBadge } from './shared/StatusBadge'
import { ActionButton } from './shared/ActionButton'
import { TaskForm } from './TaskForm'
import { useApi } from '../hooks/useApi'
import type { Task, Student } from '../types'
import { useAuth } from './AuthContext'

export const TaskTable: React.FC = () => {
  const { data, loading, error, refetch } = useApi<Task[]>('/api/tasks')
  const { data: studentsData } = useApi<Student[]>('/api/students')
  const { token } = useAuth()
  const [formOpen, setFormOpen] = useState(false)
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)

  const handleAdd = () => {
    setSelectedTask(null)
    setFormOpen(true)
  }

  const handleEdit = (task: Task) => {
    setSelectedTask(task)
    setFormOpen(true)
  }

  const handleDelete = async (task: Task) => {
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
  }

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

  if (loading) {
    return <div className="text-center py-8">Loading tasks...</div>
  }

  if (error) {
    return <div className="text-center py-8 text-error">Error: {error}</div>
  }

  return (
    <>
      <DataTable<Task>
        columns={columns}
        data={data || []}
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