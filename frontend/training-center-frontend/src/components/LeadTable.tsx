import React, { useState } from 'react'
import { DataTable, type Column } from './shared/DataTable'
import { StatusBadge } from './shared/StatusBadge'
import { ActionButton } from './shared/ActionButton'
import { LeadForm } from './LeadForm'
import { useApi } from '../hooks/useApi'
import type { Lead } from '../types'
import { useAuth } from './AuthContext'

export const LeadTable: React.FC = () => {
  const { data, loading, error, refetch } = useApi<Lead[]>('/api/leads')
  const { token } = useAuth()
  const [formOpen, setFormOpen] = useState(false)
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null)

  const handleAdd = () => {
    setSelectedLead(null)
    setFormOpen(true)
  }

  const handleEdit = (lead: Lead) => {
    setSelectedLead(lead)
    setFormOpen(true)
  }

  const handleDelete = async (lead: Lead) => {
    if (!token) return
    if (window.confirm(`Are you sure you want to delete lead "${lead.firstName} ${lead.lastName}"?`)) {
      try {
        const response = await fetch(`/api/leads/${lead.id}`, {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${token}` }
        })
        if (!response.ok) throw new Error('Failed to delete lead')
        refetch()
      } catch (e) {
        console.error('Error deleting lead:', e)
      }
    }
  }

  const handleSubmit = async (leadData: Partial<Lead>) => {
    if (!token) return
    try {
      const url = selectedLead ? `/api/leads/${selectedLead.id}` : '/api/leads'
      const method = selectedLead ? 'PUT' : 'POST'

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(leadData)
      })

      if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'Failed to save lead' }))
        throw new Error(error.message || 'Failed to save lead')
      }
      setFormOpen(false)
      setSelectedLead(null)
      refetch()
    } catch (e) {
      console.error('Error saving lead:', e)
    }
  }

  const columns: Column<Lead>[] = [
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
    { key: 'company', header: 'Company', sortable: true },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value) => <StatusBadge status={value || 'NEW'} />,
    },
    { key: 'source', header: 'Source', sortable: true },
  ]

  if (loading) {
    return <div className="text-center py-8">Loading leads...</div>
  }

  if (error) {
    return <div className="text-center py-8 text-error">Error: {error}</div>
  }

  return (
    <>
      <DataTable<Lead>
        columns={columns}
        data={data || []}
        searchPlaceholder="Search by name, email..."
        actions={(lead) => (
          <>
            <ActionButton type="edit" onClick={() => handleEdit(lead)} />
            <ActionButton type="delete" onClick={() => handleDelete(lead)} />
          </>
        )}
        onAdd={handleAdd}
        addButtonText="Add Lead"
        title="Lead Management"
        subtitle="View and manage sales leads, track conversion status."
      />
      <LeadForm
        open={formOpen}
        onOpenChange={setFormOpen}
        lead={selectedLead}
        onSubmit={handleSubmit}
      />
    </>
  )
}