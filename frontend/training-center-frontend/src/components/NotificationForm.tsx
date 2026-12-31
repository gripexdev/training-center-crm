import React, { useState, useEffect } from 'react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Textarea } from './ui/textarea'
import { Dialog, DialogFooter } from './ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import type { Notification } from '../types'

interface NotificationFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  notification?: Notification | null
  onSubmit: (data: Partial<Notification>) => void
}

export const NotificationForm: React.FC<NotificationFormProps> = ({ open, onOpenChange, notification, onSubmit }) => {
  const [userId, setUserId] = useState(notification?.userId ?? 1)
  const [type, setType] = useState(notification?.type ?? 'payment')
  const [title, setTitle] = useState(notification?.title ?? '')
  const [message, setMessage] = useState(notification?.message ?? '')
  const [relatedEntityType, setRelatedEntityType] = useState(notification?.relatedEntityType ?? '')
  const [relatedEntityId, setRelatedEntityId] = useState(notification?.relatedEntityId?.toString() ?? '')
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    setUserId(notification?.userId ?? 1)
    setType(notification?.type ?? 'payment')
    setTitle(notification?.title ?? '')
    setMessage(notification?.message ?? '')
    setRelatedEntityType(notification?.relatedEntityType ?? '')
    setRelatedEntityId(notification?.relatedEntityId?.toString() ?? '')
    setErrors({})
  }, [notification])

  // Reset form state when modal closes
  useEffect(() => {
    if (!open) {
      setUserId(notification?.userId ?? 1)
      setType('payment')
      setTitle('')
      setMessage('')
      setRelatedEntityType('')
      setRelatedEntityId('')
      setErrors({})
    }
  }, [open])


  const validate = (): boolean => {
    const e: Record<string, string> = {}
    if (!title.trim()) e.title = 'Title is required'
    if (!message.trim()) e.message = 'Message is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    onSubmit({
      userId, type, title, message,
      relatedEntityType: relatedEntityType || undefined,
      relatedEntityId: relatedEntityId ? Number(relatedEntityId) : undefined
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange} title={notification ? 'Edit Notification' : 'Create Notification'}>
      <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto">
        <div>
          <label className="text-sm font-medium text-foreground mb-1.5 block">User ID *</label>
          <Input value={userId} onChange={(e) => setUserId(Number(e.target.value))} type="number" placeholder="1" />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground mb-1.5 block">Type *</label>
          <Select value={type} onValueChange={setType}>
            <SelectTrigger><SelectValue placeholder="Select notification type" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="payment">Payment</SelectItem>
              <SelectItem value="attendance">Attendance</SelectItem>
              <SelectItem value="followup">Follow-up</SelectItem>
              <SelectItem value="session_reminder">Session Reminder</SelectItem>
              <SelectItem value="registration">Registration</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="text-sm font-medium text-foreground mb-1.5 block">Title *</label>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Important Announcement" />
          {errors.title && <p className="text-xs text-error-dark mt-1">{errors.title}</p>}
        </div>
        <div>
          <label className="text-sm font-medium text-foreground mb-1.5 block">Message *</label>
          <Textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Send important updates to students..." />
          {errors.message && <p className="text-xs text-error-dark mt-1">{errors.message}</p>}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Related Entity Type</label>
            <Input value={relatedEntityType} onChange={(e) => setRelatedEntityType(e.target.value)} placeholder="e.g., Course, Group" />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Related Entity ID</label>
            <Input value={relatedEntityId} onChange={(e) => setRelatedEntityId(e.target.value)} type="number" placeholder="ID" />
          </div>
        </div>
        <DialogFooter>
          <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button type="submit">{notification ? 'Save Changes' : 'Create Notification'}</Button>
        </DialogFooter>
      </form>
    </Dialog>
  )
}