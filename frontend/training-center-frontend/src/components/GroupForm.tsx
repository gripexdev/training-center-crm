import React, { useState, useEffect } from 'react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Dialog, DialogFooter } from './ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import type { Group } from '../types'

interface TrainerSimple {
  id: number
  firstName: string
  lastName: string
}

interface GroupFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  group?: Group | null
  trainers: TrainerSimple[]
  onSubmit: (data: Partial<Group>) => void
}

export const GroupForm: React.FC<GroupFormProps> = ({ open, onOpenChange, group, trainers, onSubmit }) => {
  const [name, setName] = useState(group?.name ?? '')
  const [description, setDescription] = useState(group?.description ?? '')
  const [trainerId, setTrainerId] = useState(group?.trainerId?.toString() ?? '')
  const [startDate, setStartDate] = useState(group?.startDate ?? '')
  const [endDate, setEndDate] = useState(group?.endDate ?? '')
  const [capacity, setCapacity] = useState(group?.capacity ? String(group.capacity) : '15')
  const [status, setStatus] = useState(group?.status ?? 'ACTIVE')
  const [weeklySchedule, setWeeklySchedule] = useState(group?.weeklySchedule ?? '')
  const [classroom, setClassroom] = useState(group?.classroom ?? '')
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    setName(group?.name ?? '')
    setDescription(group?.description ?? '')
    setTrainerId(group?.trainerId?.toString() ?? '')
    setStartDate(group?.startDate ?? '')
    setEndDate(group?.endDate ?? '')
    setStatus(group?.status ?? 'ACTIVE')
    setWeeklySchedule(group?.weeklySchedule ?? '')
    setClassroom(group?.classroom ?? '')
    setErrors({})
  }, [group])

  // Reset form state when modal closes
  useEffect(() => {
    if (!open) {
      setName('')
      setDescription('')
      setTrainerId('')
      setStartDate(group?.startDate ?? '')
      setEndDate('')
      setCapacity('15')
      setStatus('ACTIVE')
      setWeeklySchedule('')
      setClassroom('')
      setErrors({})
    }
  }, [open])


  const validate = (): boolean => {
    const e: Record<string, string> = {}
    if (!name.trim()) e.name = 'Group name is required'
    if (!capacity.trim()) e.capacity = 'Capacity is required'
    else if (isNaN(Number(capacity)) || Number(capacity) <= 0) e.capacity = 'Capacity must be a positive number'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    onSubmit({
      name, description, trainerId: trainerId ? Number(trainerId) : undefined,
      startDate, endDate, capacity: Number(capacity), status,
      weeklySchedule, classroom
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange} title={group ? 'Edit Group' : 'Add Group'}>
      <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto">
        <div>
          <label className="text-sm font-medium text-foreground mb-1.5 block">Group Name *</label>
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Arabic Language 101" />
          {errors.name && <p className="text-xs text-error-dark mt-1">{errors.name}</p>}
        </div>
        <div>
          <label className="text-sm font-medium text-foreground mb-1.5 block">Description</label>
          <Input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Learn Arabic from scratch..." />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Assigned Trainer</label>
            <Select value={trainerId} onValueChange={setTrainerId}>
              <SelectTrigger><SelectValue placeholder="Select trainer" /></SelectTrigger>
              <SelectContent>
                {trainers.map(t => (
                  <SelectItem key={t.id} value={t.id.toString()}>
                    {t.firstName} {t.lastName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Capacity *</label>
            <Input value={capacity} onChange={(e) => setCapacity(e.target.value)} type="number" placeholder="15" />
            {errors.capacity && <p className="text-xs text-error-dark mt-1">{errors.capacity}</p>}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Start Date</label>
            <Input value={startDate} onChange={(e) => setStartDate(e.target.value)} type="date" />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">End Date</label>
            <Input value={endDate} onChange={(e) => setEndDate(e.target.value)} type="date" />
          </div>
        </div>
        <div>
          <label className="text-sm font-medium text-foreground mb-1.5 block">Status</label>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="ACTIVE">Active</SelectItem>
              <SelectItem value="COMPLETED">Completed</SelectItem>
              <SelectItem value="CANCELLED">Cancelled</SelectItem>
              <SelectItem value="PAUSED">Paused</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Weekly Schedule</label>
            <Input value={weeklySchedule} onChange={(e) => setWeeklySchedule(e.target.value)} placeholder="Mon, Wed, Fri" />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Classroom</label>
            <Input value={classroom} onChange={(e) => setClassroom(e.target.value)} placeholder="Room 205, Building A" />
          </div>
        </div>
        <DialogFooter>
          <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button type="submit">{group ? 'Save Changes' : 'Create Group'}</Button>
        </DialogFooter>
      </form>
    </Dialog>
  )
}