import React, { useState, useCallback } from 'react'
import { DataTable, type Column } from './shared/DataTable'
import { StatusBadge } from './shared/StatusBadge'
import { ActionButton } from './shared/ActionButton'
import { usePaginatedApi } from '../hooks/usePaginatedApi'
import { GroupForm } from './GroupForm'
import type { Group } from '../types'
import { useApi } from '../hooks/useApi'
import { useAuth } from './AuthContext'
import { Button } from './ui/button'

export const GroupsTable: React.FC = () => {
  const { data, loading, error, totalElements, totalPages, currentPage, pageSize, fetchData, refetch } = usePaginatedApi<Group>('/api/groups')
  const { data: trainersData } = useApi<{id: number; firstName: string; lastName: string; email?: string}[]>('/api/trainers')
  const { token } = useAuth()
  const [formOpen, setFormOpen] = useState(false)
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null)

  const handleAdd = useCallback(() => {
    setSelectedGroup(null)
    setFormOpen(true)
  }, [])

  const handleEdit = useCallback((group: Group) => {
    setSelectedGroup(group)
    setFormOpen(true)
  }, [])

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
        Loading groups...
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-8" role="alert">
        <p className="text-error mb-2 font-medium">Failed to load groups</p>
        <p className="text-xs text-secondary mb-4">{error}</p>
        <Button onClick={() => refetch()} variant="outline">
          Try Again
        </Button>
      </div>
    )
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

  return (
    <>
      <DataTable<Group>
        columns={columns}
        data={data || []}
        totalElements={totalElements}
        totalPages={totalPages}
        currentPage={currentPage}
        pageSizeProp={pageSize}
        onPageChange={handlePageChange}
        onSearch={handleSearch}
        searchPlaceholder="Search by group name, status..."
        searchKeys={['name', 'status', 'classroom', 'capacity']}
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