import React, { useState } from 'react'
import { DataTable, type Column } from './shared/DataTable'
import { StatusBadge } from './shared/StatusBadge'
import { ActionButton } from './shared/ActionButton'
import { NotificationForm } from './NotificationForm'
import type { Notification } from '../types'
import { useApi } from '../hooks/useApi'
import { useAuth } from './AuthContext'

export const NotificationTable: React.FC = () => {
  const { data, loading, error, refetch } = useApi<Notification[]>('/api/notifications')
  const { token } = useAuth()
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
    if (!token) return
    if (window.confirm(`Are you sure you want to delete notification "${notification.title}"?`)) {
      try {
        const response = await fetch(`/api/notifications/${notification.id}`, {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${token}` }
        })
        if (!response.ok) throw new Error('Failed to delete notification')
        refetch()
      } catch (e) {
        console.error('Error deleting notification:', e)
      }
    }
  }

  const handleSubmit = async (notificationData: Partial<Notification>) => {
    if (!token) return
    try {
      const url = selectedNotification ? `/api/notifications/${selectedNotification.id}` : '/api/notifications'
      const method = selectedNotification ? 'PUT' : 'POST'

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(notificationData)
      })

      if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'Failed to save notification' }))
        throw new Error(error.message || 'Failed to save notification')
      }
      setFormOpen(false)
      setSelectedNotification(null)
      refetch()
    } catch (e) {
      console.error('Error saving notification:', e)
    }
  }

  const columns: Column<Notification>[] = [
    { key: 'id', header: 'ID', sortable: true },
    { key: 'type', header: 'Type', sortable: true, render: (_, row) => <StatusBadge status={row.type || 'info'} type="pending" /> },
    { key: 'title', header: 'Title', sortable: true },
    {
      key: 'message',
      header: 'Message',
      sortable: false,
      render: (_, row) => (
        <span className="max-w-[300px] block truncate" title={row.message}>
          {row.message?.substring(0, 50)}{row.message && row.message.length > 50 ? '...' : ''}
        </span>
      ),
    },
    { key: 'read', header: 'Status', sortable: true, render: (_, row) => <StatusBadge status={(row.read || row.is_read) ? 'completed' : 'pending'} /> },
    {
      key: 'createdAt',
      header: 'Created',
      sortable: true,
      render: (value) => new Date(value || '').toLocaleDateString(),
    },
  ]

  if (loading) {
    return <div className="text-center py-8">Loading notifications...</div>
  }

  if (error) {
    return <div className="text-center py-8 text-error">Error: {error}</div>
  }

  return (
    <>
      <DataTable<Notification>
        columns={columns}
        data={data || []}
        searchKeys={['title', 'type', 'message']}
      searchPlaceholder="Search notifications..."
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