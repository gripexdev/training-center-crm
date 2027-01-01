import React, { useState, useCallback } from 'react'
import { DataTable, type Column } from './shared/DataTable'
import { StatusBadge } from './shared/StatusBadge'
import { ActionButton } from './shared/ActionButton'
import { usePaginatedApi } from '../hooks/usePaginatedApi'
import { TrainerForm } from './TrainerForm'
import type { Trainer } from '../types'
import { useAuth } from './AuthContext'
import { Button } from './ui/button'

export const TrainerTable: React.FC = () => {
  const { data, loading, error, totalElements, totalPages, currentPage, pageSize, fetchData, refetch } = usePaginatedApi<Trainer>('/api/trainers')
  const { token } = useAuth()
  const [formOpen, setFormOpen] = useState(false)
  const [selectedTrainer, setSelectedTrainer] = useState<Trainer | null>(null)

  const handleAdd = useCallback(() => {
    setSelectedTrainer(null)
    setFormOpen(true)
  }, [])

  const handleEdit = useCallback((trainer: Trainer) => {
    setSelectedTrainer(trainer)
    setFormOpen(true)
  }, [])

  const handleDelete = async (trainer: Trainer) => {
    if (!token) return
    if (window.confirm(`Are you sure you want to delete "${trainer.firstName} ${trainer.lastName}"?`)) {
      try {
        const response = await fetch(`/api/trainers/${trainer.id}`, {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${token}` }
        })
        if (!response.ok) throw new Error('Failed to delete trainer')
        refetch()
      } catch (e) {
        console.error('Error deleting trainer:', e)
      }
    }
  }

  const handleSubmit = async (trainerData: Partial<Trainer>) => {
    if (!token) return
    try {
      const url = selectedTrainer ? `/api/trainers/${selectedTrainer.id}` : '/api/trainers'
      const method = selectedTrainer ? 'PUT' : 'POST'

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(trainerData)
      })

      if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'Failed to save trainer' }))
        throw new Error(error.message || 'Failed to save trainer')
      }
      setFormOpen(false)
      setSelectedTrainer(null)
      refetch()
    } catch (e) {
      console.error('Error saving trainer:', e)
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
        Loading trainers...
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-8" role="alert">
        <p className="text-error mb-2 font-medium">Failed to load trainers</p>
        <p className="text-xs text-secondary mb-4">{error}</p>
        <Button onClick={() => refetch()} variant="outline">
          Try Again
        </Button>
      </div>
    )
  }

  const columns: Column<Trainer>[] = [
    {
      key: 'id',
      header: 'Name',
      sortable: true,
      render: (_, row) => (
        <span className="font-medium text-foreground">
          {row.firstName} {row.lastName}
        </span>
      ),
    },
    { key: 'email', header: 'Email', sortable: true },
    { key: 'phone', header: 'Phone', sortable: true },
    { key: 'specialization', header: 'Specialization', sortable: true },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value) => <StatusBadge status={value || 'Active'} />,
    },
  ]

  return (
    <>
      <DataTable<Trainer>
        columns={columns}
        data={data || []}
        totalElements={totalElements}
        totalPages={totalPages}
        currentPage={currentPage}
        pageSizeProp={pageSize}
        onPageChange={handlePageChange}
        onSearch={handleSearch}
        searchPlaceholder="Search by name, email, specialization..."
        searchKeys={['id', 'firstName', 'lastName', 'email', 'phone', 'specialization', 'status']}
        actions={(trainer) => (
          <>
            <ActionButton type="edit" onClick={() => handleEdit(trainer)} />
            <ActionButton type="delete" onClick={() => handleDelete(trainer)} />
          </>
        )}
        onAdd={handleAdd}
        addButtonText="Add Trainer"
        title="Trainers"
        subtitle="View and manage training staff and their specializations."
      />
      <TrainerForm
        open={formOpen}
        onOpenChange={setFormOpen}
        trainer={selectedTrainer}
        onSubmit={handleSubmit}
      />
    </>
  )
}