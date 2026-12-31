import React, { useState, useEffect } from 'react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Dialog, DialogFooter } from './ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { Card } from './ui/card'
import type { Conference } from '../types'

interface ConferenceFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  conference?: Conference | null
  onSubmit: (data: Partial<Conference>) => void
}

export const ConferenceForm: React.FC<ConferenceFormProps> = ({ open, onOpenChange, conference, onSubmit }) => {
  const [title, setTitle] = useState(conference?.title ?? '')
  const [description, setDescription] = useState(conference?.description ?? '')
  const [meetingId, setMeetingId] = useState(conference?.meetingId ?? '')
  const [groupId, setGroupId] = useState(conference?.groupId?.toString() ?? '')
  const [trainerId, setTrainerId] = useState(conference?.trainerId?.toString() ?? '')
  const [scheduledDate, setScheduledDate] = useState(conference?.scheduledDate ? new Date(conference.scheduledDate).toISOString().slice(0, 16) : '')
  const [durationMinutes, setDurationMinutes] = useState(conference?.durationMinutes ? String(conference.durationMinutes) : '')
  const [status, setStatus] = useState(conference?.status ?? 'SCHEDULED')
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    setTitle(conference?.title ?? '')
    setDescription(conference?.description ?? '')
    setMeetingId(conference?.meetingId ?? '')
    setGroupId(conference?.groupId?.toString() ?? '')
    setTrainerId(conference?.trainerId?.toString() ?? '')
    setScheduledDate(conference?.scheduledDate ? new Date(conference.scheduledDate).toISOString().slice(0, 16) : '')
    setDurationMinutes(conference?.durationMinutes ? String(conference.durationMinutes) : '')
    setStatus(conference?.status ?? 'SCHEDULED')
    setErrors({})
  }, [conference])

  // Reset form state when modal closes
  useEffect(() => {
    if (!open) {
      setTitle('')
      setDescription('')
      setMeetingId('')
      setGroupId('')
      setTrainerId('')
      setScheduledDate('')
      setDurationMinutes('')
      setStatus('SCHEDULED')
      setErrors({})
    }
  }, [open])

  const validate = (): boolean => {
    const e: Record<string, string> = {}
    if (!title.trim()) e.title = 'Conference title is required'
    if (meetingId && !/^[a-zA-Z0-9_-]+$/.test(meetingId)) e.meetingId = 'Meeting ID must contain only letters, numbers, hyphens, and underscores'
    if (durationMinutes.trim()) {
      if (isNaN(Number(durationMinutes)) || Number(durationMinutes) < 15) e.durationMinutes = 'Duration must be at least 15 minutes'
      else if (Number(durationMinutes) > 480) e.durationMinutes = 'Duration must not exceed 480 minutes (8 hours)'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    onSubmit({
      title,
      description: description || undefined,
      meetingId: meetingId || undefined,
      groupId: groupId ? Number(groupId) : undefined,
      trainerId: trainerId ? Number(trainerId) : undefined,
      scheduledDate: scheduledDate || undefined,
      durationMinutes: durationMinutes ? Number(durationMinutes) : undefined,
      status,
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange} title={conference ? 'Edit Conference' : 'Create Conference'}>
      <Card className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto">
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Conference Title *</label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Weekly Live Session" />
            {errors.title && <p className="text-xs text-error-dark mt-1">{errors.title}</p>}
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Description</label>
            <Input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description of the live session..." />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Meeting ID</label>
            <Input value={meetingId} onChange={(e) => setMeetingId(e.target.value)} placeholder="weekly-session-101 (optional)" />
            {errors.meetingId && <p className="text-xs text-error-dark mt-1">{errors.meetingId}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Group ID</label>
              <Input value={groupId} onChange={(e) => setGroupId(e.target.value)} type="number" placeholder="1" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Trainer ID</label>
              <Input value={trainerId} onChange={(e) => setTrainerId(e.target.value)} type="number" placeholder="1" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Scheduled Date (optional)</label>
              <Input value={scheduledDate} onChange={(e) => setScheduledDate(e.target.value)} type="datetime-local" placeholder="2024-01-15T10:00" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Duration (minutes, optional)</label>
              <Input value={durationMinutes} onChange={(e) => setDurationMinutes(e.target.value)} type="number" placeholder="60" />
              {errors.durationMinutes && <p className="text-xs text-error-dark mt-1">{errors.durationMinutes}</p>}
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Status</label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="SCHEDULED">Scheduled</SelectItem>
                <SelectItem value="RUNNING">Running</SelectItem>
                <SelectItem value="ENDED">Ended</SelectItem>
                <SelectItem value="CANCELLED">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit">{conference ? 'Save Changes' : 'Create Conference'}</Button>
          </DialogFooter>
        </form>
      </Card>
    </Dialog>
  )
}
