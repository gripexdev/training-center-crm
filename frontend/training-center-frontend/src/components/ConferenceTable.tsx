import React, { useState } from 'react'
import { DataTable, type Column } from './shared/DataTable'
import { StatusBadge } from './shared/StatusBadge'
import { ActionButton } from './shared/ActionButton'
import { ConferenceForm } from './ConferenceForm'
import { ConferenceJoin } from './ConferenceJoin'
import { useApi } from '../hooks/useApi'
import type { Conference } from '../types'
import { useAuth } from './AuthContext'

export const ConferenceTable: React.FC = () => {
  const { data, loading, error, refetch } = useApi<Conference[]>('/api/conferences')
  const { token, userRole } = useAuth()
  const [formOpen, setFormOpen] = useState(false)
  const [selectedConference, setSelectedConference] = useState<Conference | null>(null)
  const [joinOpen, setJoinOpen] = useState(false)
  const [conferenceToJoin, setConferenceToJoin] = useState<Conference | null>(null)

  const isTrainer = userRole === 'ADMIN' || userRole === 'MANAGER' || userRole === 'TRAINER'

  const handleAdd = () => {
    setSelectedConference(null)
    setFormOpen(true)
  }

  const handleEdit = (conference: Conference) => {
    setSelectedConference(conference)
    setFormOpen(true)
  }

  const handleDelete = async (conference: Conference) => {
    if (!token) return
    if (window.confirm(`Are you sure you want to delete the conference "${conference.title}"?`)) {
      try {
        const response = await fetch(`/api/conferences/${conference.id}`, {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${token}` }
        })
        if (!response.ok) throw new Error('Failed to delete conference')
        refetch()
      } catch (e) {
        console.error('Error deleting conference:', e)
      }
    }
  }

  const handleJoin = (conference: Conference) => {
    setConferenceToJoin(conference)
    setJoinOpen(true)
  }

  const handleSubmit = async (conferenceData: Partial<Conference>) => {
    if (!token) return
    try {
      const url = selectedConference ? `/api/conferences/${selectedConference.id}` : '/api/conferences'
      const method = selectedConference ? 'PUT' : 'POST'

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(conferenceData)
      })

      if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'Failed to save conference' }))
        throw new Error(error.message || 'Failed to save conference')
      }
      setFormOpen(false)
      setSelectedConference(null)
      refetch()
    } catch (e) {
      console.error('Error saving conference:', e)
    }
  }

  const columns: Column<Conference>[] = [
    { key: 'title', header: 'Conference Title' },
    { key: 'meetingId', header: 'Meeting ID' },
    {
      key: 'scheduledDate',
      header: 'Scheduled Date',
      render: (value) => value ? new Date(value).toLocaleString() : '-'
    },
    {
      key: 'durationMinutes',
      header: 'Duration',
      render: (value) => `${value || 60} min`
    },
    {
      key: 'status',
      header: 'Status',
      render: (value) => <StatusBadge status={value || 'SCHEDULED'} />
    },
  ]

  if (loading) {
    return <div className="text-center py-8">Loading conferences...</div>
  }

  if (error) {
    return <div className="text-center py-8 text-red-600">Error: {error}</div>
  }

  return (
    <>
      <DataTable<Conference>
        columns={columns}
        data={data || []}
        searchPlaceholder="Search by conference title, meeting ID..."
        actions={(conference) => (
          <>
            {isTrainer && (
              <>
                <ActionButton type="edit" onClick={() => handleEdit(conference)} />
                <ActionButton type="delete" onClick={() => handleDelete(conference)} />
              </>
            )}
            <button
              onClick={() => handleJoin(conference)}
              className="p-1.5 text-[#858585] hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-all"
              title="Join Conference"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L6 2H4l6 6M13 2v4M13 2v4M18 22l-6-6M18 22v-4M18 22v-4"/></svg>
            </button>
          </>
        )}
        onAdd={isTrainer ? handleAdd : undefined}
        addButtonText="Add Conference"
        title="Live Conferences"
        subtitle="Create and join live video conferences with BigBlueButton."
      />
      {isTrainer && (
        <ConferenceForm
          open={formOpen}
          onOpenChange={setFormOpen}
          conference={selectedConference}
          onSubmit={handleSubmit}
        />
      )}
      {conferenceToJoin && (
        <ConferenceJoin
          open={joinOpen}
          onOpenChange={setJoinOpen}
          conference={conferenceToJoin}
          userRole={userRole ?? 'STUDENT'}
        />
      )}
    </>
  )
}
