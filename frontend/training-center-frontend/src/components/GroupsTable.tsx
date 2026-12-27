import React, { useState } from 'react'
import { DataTable, type Column } from './shared/DataTable'
import { StatusBadge } from './shared/StatusBadge'
import { ActionButton } from './shared/ActionButton'
import { GroupForm } from './GroupForm'
import { useApi } from '../hooks/useApi'
import type { Group } from '../types'

export const GroupsTable: React.FC = () => {
  const { data, loading, error, refetch } = useApi<Group[]>('/api/groups')
  const { data: trainersData } = useApi<{id: number; firstName: string; lastName: string; email?: string}[]>('/api/trainers')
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
    if (window.confirm(`Are you sure you want to delete "${group.name}"?`)) {
      await fetch(`/api/groups/${group.id}`, { method: 'DELETE' })
      refetch()
    }
  }

  const handleSubmit = async (groupData: Partial<Group>) => {
    const url = selectedGroup ? `/api/groups/${selectedGroup.id}` : '/api/groups'
    const method = selectedGroup ? 'PUT' : 'POST'

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(groupData)
    })
    setFormOpen(false)
    refetch()
  }

  const columns: Column<Group>[] = [
    { key: 'name', header: 'Group Name' },
    {
      key: 'capacity',
      header: 'Capacity',
      render: (_, row) => `${row.currentStudents || 0}/${row.capacity || 0}`,
    },
    {
      key: 'status',
      header: 'Status',
      render: (value) => <StatusBadge status={value || 'ACTIVE'} />,
    },
  ]

  if (loading) {
    return <div className="text-center py-8">Loading groups...</div>
  }

  if (error) {
    return <div className="text-center py-8 text-red-600">Error: {error}</div>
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