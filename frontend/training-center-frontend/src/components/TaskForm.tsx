import React, { useState, useEffect, useCallback } from 'react'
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

  // Reset form when task changes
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

  const validate = useCallback((): boolean => {
    const e: Record<string, string> = {}
    if (!title.trim() || title.trim().length > 300) {
      e.title = 'Task title is required (max 300 characters)'
    }
    if (description && description.length > 5000) {
      e.description = 'Description must not exceed 5000 characters'
    }
    if (assignedTo && (isNaN(Number(assignedTo)) || Number(assignedTo) < 1)) {
      e.assignedTo = 'Assigned student must be valid'
    }
    if (dueDate) {
      const date = new Date(dueDate)
      if (isNaN(date.getTime().valueOf())) {
        e.dueDate = 'Due date must be a valid date'
      }
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }, [title, description, assignedTo, dueDate])

  const handleSubmit = useCallback((ev: React.FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    onSubmit({
      title, description, assignedTo: assignedTo ? Number(assignedTo) : undefined,
      status, priority, dueDate
    })
    onOpenChange(false)
  }, [validate, onSubmit, title, description, assignedTo, status, priority, dueDate, onOpenChange])

  return (
    <Dialog open={open} onOpenChange={onOpenChange} title={task ? 'Edit Task' : 'Add Task'}>
      <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto">
        <div>
          <label htmlFor="task-title" className="text-sm font-medium text-foreground mb-1.5 block">
            Task Title *
          </label>
          <Input
            id="task-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Complete assignment"
            maxLength={300}
            aria-describedby="title-hint"
            aria-required="true"
          />
          <small id="title-hint" className="text-xs text-secondary block mt-1">
            Clear, actionable task description
          </small>
          {errors.title && (
            <p id="title-error" className="text-xs text-error-dark mt-1" role="alert">
              {errors.title}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="task-description" className="text-sm font-medium text-foreground mb-1.5 block">
            Description
          </label>
          <Input
            id="task-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Detailed description..."
            maxLength={5000}
            aria-describedby="description-hint"
          />
          <small id="description-hint" className="text-xs text-secondary block mt-1">
            Maximum 5000 characters
          </small>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="task-assigned-to" className="text-sm font-medium text-foreground mb-1.5 block">
              Assigned To
            </label>
            <Select value={assignedTo} onValueChange={setAssignedTo}>
              <SelectTrigger id="task-assigned-to" aria-describedby="assigned-hint">
                <SelectValue placeholder="Select student" />
              </SelectTrigger>
              <SelectContent>
                {students.map(s => (
                  <SelectItem key={s.id} value={String(s.id)}>
                    {s.firstName} {s.lastName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <small id="assigned-hint" className="text-xs text-secondary block mt-1">
              Student assigned to this task
            </small>
          </div>
          <div>
            <label htmlFor="task-due-date" className="text-sm font-medium text-foreground mb-1.5 block">
              Due Date *
            </label>
            <Input
              id="task-due-date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              type="date"
              aria-describedby="due-date-hint"
              aria-required="true"
            />
            <small id="due-date-hint" className="text-xs text-secondary block mt-1">
              Date the task should be completed
            </small>
            {errors.dueDate && (
              <p id="due-date-error" className="text-xs text-error-dark mt-1" role="alert">
                {errors.dueDate}
              </p>
            )}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="task-status" className="text-sm font-medium text-foreground mb-1.5 block">
              Status
            </label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger id="task-status" aria-describedby="status-hint">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="OPEN">Open</SelectItem>
                <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                <SelectItem value="COMPLETED">Completed</SelectItem>
              </SelectContent>
            </Select>
            <small id="status-hint" className="text-xs text-secondary block mt-1">
              Current progress status
            </small>
          </div>
          <div>
            <label htmlFor="task-priority" className="text-sm font-medium text-foreground mb-1.5 block">
              Priority
            </label>
            <Select value={priority} onValueChange={setPriority}>
              <SelectTrigger id="task-priority" aria-describedby="priority-hint">
                <SelectValue placeholder="Select priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="LOW">Low</SelectItem>
                <SelectItem value="MEDIUM">Medium</SelectItem>
                <SelectItem value="HIGH">High</SelectItem>
                <SelectItem value="URGENT">Urgent</SelectItem>
              </SelectContent>
            </Select>
            <small id="priority-hint" className="text-xs text-secondary block mt-1">
              Task urgency level
            </small>
          </div>
        </div>
        <DialogFooter>
          <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="submit" aria-describedby="submit-hint">
            {task ? 'Save Changes' : 'Create Task'}
          </Button>
          <span id="submit-hint" className="sr-only">
            Submit the task form
          </span>
        </DialogFooter>
      </form>
    </Dialog>
  )
}