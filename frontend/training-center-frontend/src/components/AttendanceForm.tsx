import React, { useState, useEffect } from 'react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Dialog, DialogFooter } from './ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import type { Attendance, Student, Group } from '../types'

interface AttendanceFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  attendance?: Attendance | null
  students: Student[]
  groups: Group[]
  onSubmit: (data: Partial<Attendance>) => void
}

export const AttendanceForm: React.FC<AttendanceFormProps> = ({ open, onOpenChange, attendance, students, groups, onSubmit }) => {
  const [studentId, setStudentId] = useState(attendance?.studentId?.toString() ?? '')
  const [groupId, setGroupId] = useState('')
  const [date, setDate] = useState(attendance?.sessionDate?.split('T')[0] ?? new Date().toISOString().split('T')[0])
  const [status, setStatus] = useState(attendance?.status ?? 'PRESENT')
  const [checkInTime, setCheckInTime] = useState(attendance?.checkInTime ?? '')
  const [checkOutTime, setCheckOutTime] = useState(attendance?.checkOutTime ?? '')
  const [notes, setNotes] = useState(attendance?.notes ?? '')
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    setStudentId(attendance?.studentId?.toString() ?? '')
    setGroupId(attendance?.groupId?.toString() ?? '')
    setDate(attendance?.sessionDate?.split('T')[0] ?? new Date().toISOString().split('T')[0])
    setStatus(attendance?.status ?? 'PRESENT')
    setCheckInTime(attendance?.checkInTime ?? '')
    setCheckOutTime(attendance?.checkOutTime ?? '')
    setNotes(attendance?.notes ?? '')
    setErrors({})
  }, [attendance])

  // Reset form state when modal closes
  useEffect(() => {
    if (!open) {
      setStudentId('')
      setGroupId('')
      setDate(new Date().toISOString().split('T')[0])
      setStatus('PRESENT')
      setCheckInTime('')
      setCheckOutTime('')
      setNotes('')
      setErrors({})
    }
  }, [open])


  const validate = (): boolean => {
    const e: Record<string, string> = {}
    if (!studentId) e.studentId = 'Student is required'
    if (!groupId) e.groupId = 'Group is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    onSubmit({
      studentId: studentId ? Number(studentId) : undefined,
      groupId: groupId ? Number(groupId) : undefined,
      sessionDate: date, status, checkInTime, checkOutTime, notes
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange} title={attendance ? 'Edit Attendance' : 'Record Attendance'}>
      <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Date</label>
            <Input value={date} onChange={(e) => setDate(e.target.value)} type="date" />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Status *</label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="PRESENT">Present</SelectItem>
                <SelectItem value="ABSENT">Absent</SelectItem>
                <SelectItem value="LATE">Late</SelectItem>
                <SelectItem value="EXCUSED">Excused</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Student *</label>
            <Select value={studentId} onValueChange={setStudentId}>
              <SelectTrigger><SelectValue placeholder="Select student" /></SelectTrigger>
              <SelectContent>
                {students.map(s => (
                  <SelectItem key={s.id} value={String(s.id)}>
                    {s.firstName} {s.lastName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.studentId && <p className="text-xs text-error-dark mt-1">{errors.studentId}</p>}
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Group *</label>
            <Select value={groupId} onValueChange={setGroupId}>
              <SelectTrigger><SelectValue placeholder="Select group" /></SelectTrigger>
              <SelectContent>
                {groups.map(g => (
                  <SelectItem key={g.id} value={String(g.id)}>
                    {g.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.groupId && <p className="text-xs text-error-dark mt-1">{errors.groupId}</p>}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Check-in Time</label>
            <Input value={checkInTime} onChange={(e) => setCheckInTime(e.target.value)} type="time" />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Check-out Time</label>
            <Input value={checkOutTime} onChange={(e) => setCheckOutTime(e.target.value)} type="time" />
          </div>
        </div>
        <div>
          <label className="text-sm font-medium text-foreground mb-1.5 block">Notes</label>
          <Input value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Additional notes..." />
        </div>
        <DialogFooter>
          <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button type="submit">{attendance ? 'Save Changes' : 'Record Attendance'}</Button>
        </DialogFooter>
      </form>
    </Dialog>
  )
}