import React, { useState, useCallback } from 'react'
import { DataTable, type Column } from './shared/DataTable'
import { StatusBadge } from './shared/StatusBadge'
import { ActionButton } from './shared/ActionButton'
import { LeadForm } from './LeadForm'
import { usePaginatedApi } from '../hooks/usePaginatedApi'
import type { Lead } from '../types'
import { useAuth } from './AuthContext'
import { Button } from './ui/button'

export const LeadTable: React.FC = () => {
  const { data, loading, error, totalElements, totalPages, currentPage, pageSize, fetchData, refetch } = usePaginatedApi<Lead>('/api/leads')
  const { token } = useAuth()
  const [formOpen, setFormOpen] = useState(false)
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null)

  const handleAdd = useCallback(() => {
    setSelectedLead(null)
    setFormOpen(true)
  }, [])

  const handleEdit = useCallback((lead: Lead) => {
    setSelectedLead(lead)
    setFormOpen(true)
  }, [])

  const handleDelete = useCallback(async (lead: Lead) => {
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
  }, [token, refetch])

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
        Loading leads...
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-8" role="alert">
        <p className="text-error mb-2 font-medium">Failed to load leads</p>
        <p className="text-xs text-secondary mb-4">{error}</p>
        <Button onClick={() => refetch()} variant="outline">
          Try Again
        </Button>
      </div>
    )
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

  return (
    <>
      <DataTable<Lead>
        columns={columns}
        data={data || []}
        totalElements={totalElements}
        totalPages={totalPages}
        currentPage={currentPage}
        pageSizeProp={pageSize}
        onPageChange={handlePageChange}
        onSearch={handleSearch}
        searchPlaceholder="Search by name, email, company..."
        searchKeys={['id', 'firstName', 'lastName', 'email', 'phone', 'company', 'status', 'source']}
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