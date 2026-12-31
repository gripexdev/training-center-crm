import React, { useState } from 'react'
import { DataTable, type Column } from './shared/DataTable'
import { StatusBadge } from './shared/StatusBadge'
import { ActionButton } from './shared/ActionButton'
import { GroupForm } from './GroupForm'
import { useApi } from '../hooks/useApi'
import type { Group } from '../types'
import { useAuth } from './AuthContext'

export const GroupsTable: React.FC = () => {
  const { data, loading, error, refetch } = useApi<Group[]>('/api/groups')
  const { data: trainersData } = useApi<{id: number; firstName: string; lastName: string; email?: string}[]>('/api/trainers')
  const { token } = useAuth()
  const [formOpen, setFormOpen] = useState(false)
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null)

  const handleAdd = () => {
    setSelectedGroup(null)
    setFormOpen(true)
  }

  const handleEdit = (group: Group) => {
    setSelectedGroup(group)
    setFormOpen(true)
  }

  const handleDelete = async (group: Group) => {
    if (!token) return
    if (window.confirm(`Are you sure you want to delete "${group.name}"?`)) {
      try {
        const response = await fetch(`/api/groups/${group.id}`, {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${token}` }
        })
        if (!response.ok) throw new Error('Failed to delete group')
        refetch()
      } catch (e) {
        console.error('Error deleting group:', e)
      }
    }
  }

  const handleSubmit = async (groupData: Partial<Group>) => {
    if (!token) return
    try {
      const url = selectedGroup ? `/api/groups/${selectedGroup.id}` : '/api/groups'
      const method = selectedGroup ? 'PUT' : 'POST'

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(groupData)
      })

      if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'Failed to save group' }))
        throw new Error(error.message || 'Failed to save group')
      }
      setFormOpen(false)
      setSelectedGroup(null)
      refetch()
    } catch (e) {
      console.error('Error saving group:', e)
    }
  }

  const columns: Column<Group>[] = [
    { key: 'name', header: 'Group Name', sortable: true },
    {
      key: 'capacity',
      header: 'Capacity',
      sortable: true,
      render: (_, row) => `${row.currentStudents || 0}/${row.capacity || 0}`,
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value) => <StatusBadge status={value || 'ACTIVE'} />,
    },
  ]

  if (loading) {
    return <div className="text-center py-8">Loading groups...</div>
  }

  if (error) {
    return <div className="text-center py-8 text-error">Error: {error}</div>
  }

  return (
    <>
      <DataTable<Group>
        columns={columns}
        data={data || []}
        searchPlaceholder="Search by group name, trainer..."
        actions={(group) => (
          <>
            <ActionButton type="edit" onClick={() => handleEdit(group)} />
            <ActionButton type="delete" onClick={() => handleDelete(group)} />
          </>
        )}
        onAdd={handleAdd}
        addButtonText="Add Group"
        title="Training Groups"
        subtitle="View and manage training groups and scheduling."
      />
      <GroupForm
        open={formOpen}
        onOpenChange={setFormOpen}
        group={selectedGroup}
        trainers={trainersData || []}
        onSubmit={handleSubmit}
      />
    </>
  )
}