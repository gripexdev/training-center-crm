import React, { useState } from 'react'
import { DataTable, type Column } from './shared/DataTable'
import { StatusBadge } from './shared/StatusBadge'
import { ActionButton } from './shared/ActionButton'
import { TrainerForm } from './TrainerForm'
import type { Trainer } from '../types'
import { useApi } from '../hooks/useApi'

export const TrainerTable: React.FC = () => {
  const { data, loading, error, refetch } = useApi<Trainer[]>('/api/trainers')
  const [formOpen, setFormOpen] = useState(false)
  const [selectedTrainer, setSelectedTrainer] = useState<Trainer | null>(null)

  const handleAdd = () => {
    setSelectedTrainer(null)
    setFormOpen(true)
  }

  const handleEdit = (trainer: Trainer) => {
    setSelectedTrainer(trainer)
    setFormOpen(true)
  }

  const handleDelete = async (trainer: Trainer) => {
    if (window.confirm(`Are you sure you want to delete "${trainer.firstName} ${trainer.lastName}"?`)) {
      await fetch(`/api/trainers/${trainer.id}`, { method: 'DELETE' })
      refetch()
    }
  }

  const handleSubmit = async (trainerData: Partial<Trainer>) => {
    const url = selectedTrainer ? `/api/trainers/${selectedTrainer.id}` : '/api/trainers'
    const method = selectedTrainer ? 'PUT' : 'POST'

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(trainerData)
    })
    setFormOpen(false)
    refetch()
  }

  const columns: Column<Trainer>[] = [
    {
      key: 'id',
      header: 'Name',
      render: (_, row) => (
        <span className="font-medium text-[#111111]">
          {row.firstName} {row.lastName}
        </span>
      ),
    },
    { key: 'email', header: 'Email' },
    { key: 'phone', header: 'Phone' },
    { key: 'specialization', header: 'Specialization' },
    {
      key: 'status',
      header: 'Status',
      render: (value) => <StatusBadge status={value || 'Active'} />,
    },
  ]

  if (loading) {
    return <div className="text-center py-8">Loading trainers...</div>
  }

  if (error) {
    return <div className="text-center py-8 text-red-600">Error: {error}</div>
  }

  return (
    <>
      <DataTable<Trainer>
        columns={columns}
        data={data || []}
        searchPlaceholder="Search by name, email..."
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