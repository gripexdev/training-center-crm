import React, { useState } from 'react'
import { DataTable, type Column } from './shared/DataTable'
import { StatusBadge } from './shared/StatusBadge'
import { ActionButton } from './shared/ActionButton'
import { NotificationForm } from './NotificationForm'
import type { Notification } from '../types'
import { useApi } from '../hooks/useApi'

export const NotificationTable: React.FC = () => {
  const { data, loading, error, refetch } = useApi<Notification[]>('/api/notifications')
  const [formOpen, setFormOpen] = useState(false)
  const [selectedNotification, setSelectedNotification] = useState<Notification | null>(null)

  const handleAdd = () => {
    setSelectedNotification(null)
    setFormOpen(true)
  }

  const handleEdit = (notification: Notification) => {
    setSelectedNotification(notification)
    setFormOpen(true)
  }

  const handleDelete = async (notification: Notification) => {
    if (window.confirm(`Are you sure you want to delete notification "${notification.title}"?`)) {
      await fetch(`/api/notifications/${notification.id}`, { method: 'DELETE' })
      refetch()
    }
  }

  const handleSubmit = async (notificationData: Partial<Notification>) => {
    const url = selectedNotification ? `/api/notifications/${selectedNotification.id}` : '/api/notifications'
    const method = selectedNotification ? 'PUT' : 'POST'

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(notificationData)
    })
    setFormOpen(false)
    refetch()
  }

  const columns: Column<Notification>[] = [
    { key: 'id', header: 'ID' },
    { key: 'type', header: 'Type', render: (_, row) => <StatusBadge status={row.type || 'info'} type="pending" /> },
    { key: 'title', header: 'Title' },
    {
      key: 'message',
      header: 'Message',
      render: (_, row) => (
        <span className="max-w-[300px] block truncate" title={row.message}>
          {row.message?.substring(0, 50)}{row.message && row.message.length > 50 ? '...' : ''}
        </span>
      ),
    },
    { key: 'read', header: 'Status', render: (_, row) => <StatusBadge status={(row.read || row.is_read) ? 'completed' : 'pending'} /> },
    {
      key: 'createdAt',
      header: 'Created',
      render: (value) => new Date(value || '').toLocaleDateString(),
    },
  ]

  if (loading) {
    return <div className="text-center py-8">Loading notifications...</div>
  }

  if (error) {
    return <div className="text-center py-8 text-red-600">Error: {error}</div>
  }

  return (
    <>
      <DataTable<Notification>
        columns={columns}
        data={data || []}
        searchPlaceholder="Search by title, type..."
        actions={(notification) => (
          <>
            <ActionButton type="edit" onClick={() => handleEdit(notification)} />
            <ActionButton type="delete" onClick={() => handleDelete(notification)} />
          </>
        )}
        onAdd={handleAdd}
        addButtonText="Send Notification"
        title="Notifications"
        subtitle="View and manage system notifications."
      />
      <NotificationForm
        open={formOpen}
        onOpenChange={setFormOpen}
        notification={selectedNotification}
        onSubmit={handleSubmit}
      />
    </>
  )
}