import React, { useState, useEffect, useCallback } from 'react'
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

  // Reset form state when conference changes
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

  const validate = useCallback((): boolean => {
    const e: Record<string, string> = {}
    if (!title.trim() || title.trim().length > 200) {
      e.title = 'Conference title is required (max 200 characters)'
    }
    if (description && description.length > 1000) {
      e.description = 'Description must not exceed 1000 characters'
    }
    if (meetingId && (meetingId.length > 50 || !/^[a-zA-Z0-9_-]+$/.test(meetingId))) {
      e.meetingId = 'Meeting ID must be 50 characters max and contain only letters, numbers, hyphens, and underscores'
    }
    if (groupId && (isNaN(Number(groupId)) || Number(groupId) < 1 || Number(groupId) > 999999)) {
      e.groupId = 'Group ID must be a positive number between 1 and 999999'
    }
    if (trainerId && (isNaN(Number(trainerId)) || Number(trainerId) < 1 || Number(trainerId) > 999999)) {
      e.trainerId = 'Trainer ID must be a positive number between 1 and 999999'
    }
    if (durationMinutes.trim()) {
      if (isNaN(Number(durationMinutes)) || Number(durationMinutes) < 15) {
        e.durationMinutes = 'Duration must be at least 15 minutes'
      } else if (Number(durationMinutes) > 480) {
        e.durationMinutes = 'Duration must not exceed 480 minutes (8 hours)'
      }
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }, [title, description, meetingId, groupId, trainerId, durationMinutes])

  const handleSubmit = useCallback((ev: React.FormEvent) => {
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
  }, [validate, onSubmit, title, description, meetingId, groupId, trainerId, scheduledDate, durationMinutes, status, onOpenChange])

  return (
    <Dialog open={open} onOpenChange={onOpenChange} title={conference ? 'Edit Conference' : 'Create Conference'}>
      <Card className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto">
          <div>
            <label htmlFor="conference-title" className="text-sm font-medium text-foreground mb-1.5 block">
              Conference Title *
            </label>
            <Input
              id="conference-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Weekly Live Session"
              maxLength={200}
              aria-describedby="title-hint"
              aria-required="true"
            />
            <small id="title-hint" className="text-xs text-secondary block mt-1">
              Enter a descriptive name for the conference
            </small>
            {errors.title && (
              <p id="title-error" className="text-xs text-error-dark mt-1" role="alert">
                {errors.title}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="conference-description" className="text-sm font-medium text-foreground mb-1.5 block">
              Description
            </label>
            <Input
              id="conference-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Description of the live session..."
              maxLength={1000}
              aria-describedby="description-hint"
            />
            <small id="description-hint" className="text-xs text-secondary block mt-1">
              Maximum 1000 characters
            </small>
          </div>
          <div>
            <label htmlFor="meeting-id" className="text-sm font-medium text-foreground mb-1.5 block">
              Meeting ID
            </label>
            <Input
              id="meeting-id"
              value={meetingId}
              onChange={(e) => setMeetingId(e.target.value)}
              placeholder="weekly-session-101 (optional)"
              maxLength={50}
              aria-describedby="meeting-id-hint"
            />
            <small id="meeting-id-hint" className="text-xs text-secondary block mt-1">
              Letters, numbers, hyphens, and underscores only
            </small>
            {errors.meetingId && (
              <p id="meeting-id-error" className="text-xs text-error-dark mt-1" role="alert">
                {errors.meetingId}
              </p>
            )}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="group-id" className="text-sm font-medium text-foreground mb-1.5 block">
                Group ID
              </label>
              <Input
                id="group-id"
                value={groupId}
                onChange={(e) => setGroupId(e.target.value)}
                type="number"
                min="1"
                max="999999"
                placeholder="1"
              />
            </div>
            <div>
              <label htmlFor="trainer-id" className="text-sm font-medium text-foreground mb-1.5 block">
                Trainer ID
              </label>
              <Input
                id="trainer-id"
                value={trainerId}
                onChange={(e) => setTrainerId(e.target.value)}
                type="number"
                min="1"
                max="999999"
                placeholder="1"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="scheduled-date" className="text-sm font-medium text-foreground mb-1.5 block">
                Scheduled Date
              </label>
              <Input
                id="scheduled-date"
                value={scheduledDate}
                onChange={(e) => setScheduledDate(e.target.value)}
                type="datetime-local"
                aria-describedby="date-hint"
              />
              <small id="date-hint" className="text-xs text-secondary block mt-1">
                Format: YYYY-MM-DDTHH:MM
              </small>
            </div>
            <div>
              <label htmlFor="duration-minutes" className="text-sm font-medium text-foreground mb-1.5 block">
                Duration (minutes)
              </label>
              <Input
                id="duration-minutes"
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(e.target.value)}
                type="number"
                min="15"
                max="480"
                step="5"
                placeholder="60"
                aria-describedby="duration-hint"
              />
              <small id="duration-hint" className="text-xs text-secondary block mt-1">
                Minimum 15 minutes, maximum 8 hours
              </small>
              {errors.durationMinutes && (
                <p id="duration-error" className="text-xs text-error-dark mt-1" role="alert">
                  {errors.durationMinutes}
                </p>
              )}
            </div>
          </div>
          <div>
            <label htmlFor="conference-status" className="text-sm font-medium text-foreground mb-1.5 block">
              Status
            </label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger id="conference-status" aria-describedby="status-hint">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="SCHEDULED">Scheduled</SelectItem>
                <SelectItem value="RUNNING">Running</SelectItem>
                <SelectItem value="ENDED">Ended</SelectItem>
                <SelectItem value="CANCELLED">Cancelled</SelectItem>
              </SelectContent>
            </Select>
            <small id="status-hint" className="text-xs text-secondary block mt-1">
              Current status of the conference
            </small>
          </div>
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" aria-describedby="submit-hint">
              {conference ? 'Save Changes' : 'Create Conference'}
            </Button>
            <span id="submit-hint" className="sr-only">
              Submit the conference form
            </span>
          </DialogFooter>
        </form>
      </Card>
    </Dialog>
  )
}
