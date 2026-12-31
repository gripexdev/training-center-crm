import React, { useState, useEffect } from 'react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Dialog, DialogFooter } from './ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import type { Task, Student } from '../types'

interface TaskFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  task?: Task | null
  students: Student[]
  onSubmit: (data: Partial<Task>) => void
}

export const TaskForm: React.FC<TaskFormProps> = ({ open, onOpenChange, task, students, onSubmit }) => {
  const [title, setTitle] = useState(task?.title ?? '')
  const [description, setDescription] = useState(task?.description ?? '')
  const [assignedTo, setAssignedTo] = useState(task?.assignedTo?.toString() ?? '')
  const [status, setStatus] = useState(task?.status ?? 'PENDING')
  const [priority, setPriority] = useState(task?.priority ?? 'MEDIUM')
  const [dueDate, setDueDate] = useState(task?.dueDate?.split('T')[0] ?? '')
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    setTitle(task?.title ?? '')
    setDescription(task?.description ?? '')
    setAssignedTo(task?.assignedTo?.toString() ?? '')
    setStatus(task?.status ?? 'PENDING')
    setPriority(task?.priority ?? 'MEDIUM')
    setDueDate(task?.dueDate?.split('T')[0] ?? '')
    setErrors({})
  }, [task])

  // Reset form state when modal closes
  useEffect(() => {
    if (!open) {
      setTitle('')
      setDescription('')
      setAssignedTo('')
      setStatus('PENDING')
      setPriority('MEDIUM')
      setDueDate('')
      setErrors({})
    }
  }, [open])

  // Reset form state when modal closes
  useEffect(() => {
    if (!open) {
      setTitle('')
      setDescription('')
      setAssignedTo('')
      setStatus('PENDING')
      setPriority('MEDIUM')
      setDueDate('')
      setErrors({})
    }
  }, [open])


  const validate = (): boolean => {
    const e: Record<string, string> = {}
    if (!title.trim()) e.title = 'Task title is required'
    if (!dueDate) e.dueDate = 'Due date is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    onSubmit({
      title, description, assignedTo: assignedTo ? Number(assignedTo) : undefined,
      status, priority, dueDate
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange} title={task ? 'Edit Task' : 'Add Task'}>
      <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto">
        <div>
          <label className="text-sm font-medium text-foreground mb-1.5 block">Task Title *</label>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Complete assignment" />
          {errors.title && <p className="text-xs text-error-dark mt-1">{errors.title}</p>}
        </div>
        <div>
          <label className="text-sm font-medium text-foreground mb-1.5 block">Description</label>
          <Input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Detailed description..." />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Assigned To</label>
            <Select value={assignedTo} onValueChange={setAssignedTo}>
              <SelectTrigger><SelectValue placeholder="Select student" /></SelectTrigger>
              <SelectContent>
                {students.map(s => (
                  <SelectItem key={s.id} value={String(s.id)}>
                    {s.firstName} {s.lastName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Due Date *</label>
            <Input value={dueDate} onChange={(e) => setDueDate(e.target.value)} type="date" />
            {errors.dueDate && <p className="text-xs text-error-dark mt-1">{errors.dueDate}</p>}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Status</label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="OPEN">Open</SelectItem>
                <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                <SelectItem value="COMPLETED">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Priority</label>
            <Select value={priority} onValueChange={setPriority}>
              <SelectTrigger><SelectValue placeholder="Select priority" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="LOW">Low</SelectItem>
                <SelectItem value="MEDIUM">Medium</SelectItem>
                <SelectItem value="HIGH">High</SelectItem>
                <SelectItem value="URGENT">Urgent</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button type="submit">{task ? 'Save Changes' : 'Create Task'}</Button>
        </DialogFooter>
      </form>
    </Dialog>
  )
}