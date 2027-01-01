import React, { useState, useCallback } from 'react'
import { DataTable, type Column } from './shared/DataTable'
import { StatusBadge } from './shared/StatusBadge'
import { ActionButton } from './shared/ActionButton'
import { usePaginatedApi } from '../hooks/usePaginatedApi'
import { ConferenceForm } from './ConferenceForm'
import { ConferenceJoin } from './ConferenceJoin'
import { Button } from './ui/button'
import { Dialog, DialogFooter } from './ui/dialog'
import { Card } from './ui/card'
import type { Conference } from '../types'
import { useAuth } from './AuthContext'

// Helper function for proper date formatting with i18n support
const formatDateTime = (dateString: string | undefined): string => {
  if (!dateString) return '-'
  try {
    const date = new Date(dateString)
    if (isNaN(date.getTime())) return '-'
    return date.toLocaleString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  } catch {
    return '-'
  }
}

// Helper function for duration formatting
const formatDuration = (minutes: number | undefined): string => {
  if (minutes === undefined || minutes === null) return '-'
  if (minutes < 60) return `${minutes} min`
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  return `${hours}h ${mins}m`
}

export const ConferenceTable: React.FC = () => {
  const { data, loading, error, totalElements, totalPages, currentPage, pageSize, fetchData, refetch } = usePaginatedApi<Conference>('/api/conferences')
  const { token, userRole } = useAuth()
  const [formOpen, setFormOpen] = useState(false)
  const [selectedConference, setSelectedConference] = useState<Conference | null>(null)
  const [joinOpen, setJoinOpen] = useState(false)
  const [conferenceToJoin, setConferenceToJoin] = useState<Conference | null>(null)

  // Recordings dialog state
  const [recordingsOpen, setRecordingsOpen] = useState(false)
  const [recordingsConference, setRecordingsConference] = useState<Conference | null>(null)
  const [recordings, setRecordings] = useState<any[]>([])
  const [recordingsLoading, setRecordingsLoading] = useState(false)
  const [recordingsError, setRecordingsError] = useState<string | null>(null)
  const [publishingId, setPublishingId] = useState<string | null>(null)

  // End conference dialog state
  const [endOpen, setEndOpen] = useState(false)
  const [conferenceToEnd, setConferenceToEnd] = useState<Conference | null>(null)
  const [moderatorPin, setModeratorPin] = useState('2222')
  const [ending, setEnding] = useState(false)
  const [endError, setEndError] = useState<string | null>(null)

  const isTrainer = userRole === 'ADMIN' || userRole === 'MANAGER' || userRole === 'TRAINER'

  // Memoized handlers for better performance
  const handleAdd = useCallback(() => {
    setSelectedConference(null)
    setFormOpen(true)
  }, [])

  const handleEdit = useCallback((conference: Conference) => {
    setSelectedConference(conference)
    setFormOpen(true)
  }, [])

  const handleDelete = useCallback(async (conference: Conference) => {
    if (!token) return
    const confirmed = window.confirm(`Are you sure you want to delete the conference "${conference.title}"?\nThis action cannot be undone.`)
    if (!confirmed) return
    try {
      const response = await fetch(`/api/conferences/${conference.id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      })
      if (!response.ok) throw new Error('Failed to delete conference')
      refetch()
      alert('Conference deleted successfully!')
    } catch (e) {
      console.error('Error deleting conference:', e)
      alert('Failed to delete conference. Please try again.')
    }
  }, [token, refetch])

  const handleJoin = useCallback((conference: Conference) => {
    setConferenceToJoin(conference)
    setJoinOpen(true)
  }, [])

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
        const errorData = await response.json().catch(() => ({ message: 'Failed to save conference' }))
        throw new Error(errorData.message || 'Failed to save conference')
      }
      setFormOpen(false)
      setSelectedConference(null)
      refetch()
    } catch (e: any) {
      console.error('Error saving conference:', e)
      alert(e.message || 'Failed to save conference. Please try again.')
    }
  }

  const handleOpenRecordings = async (conference: Conference) => {
    if (!token) return
    setRecordingsConference(conference)
    setRecordingsOpen(true)
    setRecordings([])
    setRecordingsError(null)
    setRecordingsLoading(true)
    try {
      const response = await fetch(`/api/conferences/${conference.id}/recordings`, {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      if (!response.ok) throw new Error('Failed to load recordings')
      const data = await response.json()
      setRecordings(Array.isArray(data) ? data : [])
    } catch (e: any) {
      setRecordingsError(e.message || 'Failed to load recordings')
    } finally {
      setRecordingsLoading(false)
    }
  }

  const handlePublishRecording = async (recordingId: string) => {
    if (!recordingsConference?.id || !token) return
    setPublishingId(recordingId)
    try {
      const response = await fetch(`/api/conferences/${recordingsConference.id}/recordings/${recordingId}/publish`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` }
      })
      if (!response.ok) throw new Error('Failed to publish recording')
      const data = await response.json()
      // Refresh recordings list
      await handleOpenRecordings(recordingsConference)
      // Update conference recording info if available
      if (data?.released) {
        refetch()
      }
      alert('Recording published successfully!')
    } catch (e: any) {
      console.error('Error publishing recording:', e)
      alert(e.message || 'Failed to publish recording. Please try again.')
    } finally {
      setPublishingId(null)
    }
  }

  const handleOpenEnd = (conference: Conference) => {
    setConferenceToEnd(conference)
    setModeratorPin('')
    setEndError(null)
    setEndOpen(true)
  }

  const handleEndConference = async () => {
    if (!conferenceToEnd?.id || !token) return
    setEnding(true)
    setEndError(null)
    try {
      const response = await fetch(`/api/conferences/${conferenceToEnd.id}/end?moderatorPin=${encodeURIComponent(moderatorPin)}`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` }
      })
      if (!response.ok) {
        const err = await response.json().catch(() => ({ message: 'Failed to end conference' }))
        throw new Error(err.message || 'Failed to end conference')
      }
      setEndOpen(false)
      setConferenceToEnd(null)
      refetch()
      alert('Conference ended successfully!')
    } catch (e: any) {
      setEndError(e.message || 'Failed to end conference')
    } finally {
      setEnding(false)
    }
  }

  const columns: Column<Conference>[] = [
    { key: 'title', header: 'Conference Title', sortable: true, ariaLabel: 'Sort by title' },
    { key: 'meetingId', header: 'Meeting ID', sortable: true, ariaLabel: 'Sort by meeting ID' },
    {
      key: 'scheduledDate',
      header: 'Scheduled Date',
      sortable: true,
      ariaLabel: 'Sort by scheduled date',
      render: (value) => value ? formatDateTime(value) : '-'
    },
    {
      key: 'durationMinutes',
      header: 'Duration',
      sortable: true,
      ariaLabel: 'Sort by duration',
      render: (value) => formatDuration(value)
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      ariaLabel: 'Sort by status',
      render: (value) => <StatusBadge status={value || 'SCHEDULED'} />
    },
    {
      key: 'recordingUrl',
      header: 'Recording',
      sortable: false,
      ariaLabel: 'Recording status',
      render: (value, row) => (
        <a
          href={value || undefined}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-info hover:underline focus:outline-none focus:ring-2 focus:ring-info focus:ring-offset-1 rounded"
          aria-label={value ? `View recording for ${row.title}` : 'No recording available'}
        >
          {value ? 'View' : '-'}
        </a>
      )
    },
  ]

  const handleSearch = useCallback((search: string) => {
    fetchData({ page: 0, size: pageSize, search })
  }, [fetchData, pageSize])

  const onPageChange = useCallback((page: number) => {
    fetchData({ page, size: pageSize, search: '' })
  }, [fetchData, pageSize])

  const getRecordingPlaybackUrl = (rec: any): string | null => {
    const playback = rec?.playback
    if (Array.isArray(playback) && playback.length > 0) {
      return playback[0]?.url || null
    }
    if (typeof playback === 'string') return playback
    return rec?.url || rec?.download || null
  }

  const getRecordingDownloadUrl = (rec: any): string | null => {
    return rec?.download || rec?.url || null
  }

  if (loading) {
    return (
      <div className="text-center py-8 text-secondary" role="status" aria-live="polite">
        <span className="spinner mr-2" aria-hidden="true">⟳</span>
        Loading conferences...
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-8" role="alert">
        <p className="text-error mb-2 font-medium">Failed to load conferences</p>
        <p className="text-xs text-secondary mb-4">{error}</p>
        <Button onClick={() => refetch()} variant="outline">
          Try Again
        </Button>
      </div>
    )
  }

  if (!data || data.length === 0) {
    return (
      <div className="text-center py-12" role="status" aria-live="polite">
        <p className="text-secondary mb-4">No conferences scheduled yet.</p>
        {isTrainer && (
          <Button onClick={handleAdd} variant="outline">
            Create First Conference
          </Button>
        )}
      </div>
    )
  }

  return (
    <>
      <DataTable<Conference>
        columns={columns}
        data={data || []}
        totalElements={totalElements}
        totalPages={totalPages}
        currentPage={currentPage}
        pageSizeProp={pageSize}
        onPageChange={onPageChange}
        onSearch={handleSearch}
        searchPlaceholder="Search by conference title, meeting ID..."
        searchKeys={['title', 'meetingId', 'status']}
        actions={(conference) => (
          <>
            {isTrainer && (
              <>
                <ActionButton type="edit" onClick={() => handleEdit(conference)} />
                <ActionButton type="delete" onClick={() => handleDelete(conference)} />
                <button
                  onClick={() => handleOpenRecordings(conference)}
                  className="p-1.5 text-secondary hover:text-info hover:bg-info/15 rounded-lg transition-all apple-press"
                  title="Recordings"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/></svg>
                </button>
                {conference.status !== 'ENDED' && (
                  <button
                    onClick={() => handleOpenEnd(conference)}
                    className="p-1.5 text-secondary hover:text-error hover:bg-error/15 rounded-lg transition-all apple-press"
                    title="End Conference"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="6" y="6" width="12" height="12" rx="1" ry="1"/></svg>
                  </button>
                )}
              </>
            )}
            <button
              onClick={() => handleJoin(conference)}
              className="p-1.5 text-secondary hover:text-success hover:bg-success/15 rounded-lg transition-all apple-press"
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
        />
      )}

      {/* Recordings dialog */}
      <Dialog open={recordingsOpen} onOpenChange={setRecordingsOpen} title={`Recordings: ${recordingsConference?.title || ''}`}>
        <Card className="p-6">
          <div className="space-y-4 max-h-[70vh] overflow-y-auto">
            {recordingsLoading && <p className="text-xs text-secondary">Loading recordings...</p>}
            {recordingsError && <p className="text-xs text-error-dark">{recordingsError}</p>}
            {!recordingsLoading && !recordingsError && recordings.length === 0 && (
              <p className="text-xs text-secondary">No recordings available for this conference yet.</p>
            )}
            {recordings.map((rec: any, idx: number) => {
              const recId = String(rec?.recordID || rec?.id || idx)
              const published = rec?.published === true || rec?.released === true || rec?.published === 'true'
              const playbackUrl = getRecordingPlaybackUrl(rec)
              const downloadUrl = getRecordingDownloadUrl(rec)
              return (
                <div key={recId} className="border border-border rounded-xl p-3 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-medium text-foreground">{rec?.name || `Recording ${idx + 1}`}</p>
                      <p className="text-xs text-secondary">{rec?.length ? `${rec.length} sec` : ''} {published ? '• Published' : '• Unpublished'}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      {playbackUrl && (
                        <a href={playbackUrl} target="_blank" rel="noopener noreferrer" className="p-1.5 text-secondary hover:text-success hover:bg-success/15 rounded-lg transition-all apple-press" title="Play">
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                        </a>
                      )}
                      {downloadUrl && (
                        <a href={downloadUrl} target="_blank" rel="noopener noreferrer" className="p-1.5 text-secondary hover:text-foreground hover:bg-background rounded-lg transition-all apple-press" title="Download">
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                        </a>
                      )}
                      {isTrainer && !published && (
                        <Button
                          type="button"
                          onClick={() => handlePublishRecording(recId)}
                          disabled={publishingId === recId}
                        >
                          {publishingId === recId ? 'Publishing...' : 'Publish'}
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
            <DialogFooter>
              <Button type="button" variant="ghost" onClick={() => setRecordingsOpen(false)}>Close</Button>
            </DialogFooter>
          </div>
        </Card>
      </Dialog>

      {/* End conference dialog */}
      <Dialog open={endOpen} onOpenChange={setEndOpen} title={`End Conference: ${conferenceToEnd?.title || ''}`}>
        <Card className="p-6">
          <div className="space-y-4">
            <p className="text-xs text-secondary">Enter the moderator PIN to end this live meeting. Recording will be available afterwards.</p>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Moderator PIN</label>
              <input
                value={moderatorPin}
                onChange={(e) => setModeratorPin(e.target.value)}
                className="w-full pl-4 pr-4 py-2 rounded-xl border border-border bg-background text-xs text-foreground outline-none focus:border-foreground transition-colors"
              />
            </div>
            {endError && <p className="text-xs text-error-dark">{endError}</p>}
            <DialogFooter>
              <Button type="button" variant="ghost" onClick={() => setEndOpen(false)}>Cancel</Button>
              <Button type="button" onClick={handleEndConference} disabled={ending}>
                {ending ? 'Ending...' : 'End Conference'}
              </Button>
            </DialogFooter>
          </div>
        </Card>
      </Dialog>
    </>
  )
}