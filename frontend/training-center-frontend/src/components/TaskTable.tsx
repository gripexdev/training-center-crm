import React, { useState } from 'react'
import { DataTable, type Column } from './shared/DataTable'
import { StatusBadge } from './shared/StatusBadge'
import { ActionButton } from './shared/ActionButton'
import { TaskForm } from './TaskForm'
import { useApi } from '../hooks/useApi'
import type { Task, Student } from '../types'

export const TaskTable: React.FC = () => {
  const { data, loading, error, refetch } = useApi<Task[]>('/api/tasks')
  const { data: studentsData } = useApi<Student[]>('/api/students')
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
    if (window.confirm(`Are you sure you want to delete "${task.title}"?`)) {
      await fetch(`/api/tasks/${task.id}`, { method: 'DELETE' })
      refetch()
    }
  }

  const handleSubmit = async (taskData: Partial<Task>) => {
    const url = selectedTask ? `/api/tasks/${selectedTask.id}` : '/api/tasks'
    const method = selectedTask ? 'PUT' : 'POST'

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(taskData)
    })
    setFormOpen(false)
    refetch()
  }

  const columns: Column<Task>[] = [
    { key: 'id', header: 'ID' },
    { key: 'title', header: 'Task' },
    {
      key: 'priority',
      header: 'Priority',
      render: (value) => <StatusBadge status={value || 'MEDIUM'} type={value?.toLowerCase() as any} />,
    },
    {
      key: 'status',
      header: 'Status',
      render: (value) => <StatusBadge status={value || 'OPEN'} />,
    },
    { key: 'dueDate', header: 'Due Date' },
  ]

  if (loading) {
    return <div className="text-center py-8">Loading tasks...</div>
  }

  if (error) {
    return <div className="text-center py-8 text-red-600">Error: {error}</div>
  }

  return (
    <>
      <DataTable<Task>
        columns={columns}
        data={data || []}
        searchPlaceholder="Search by task, assignee..."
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