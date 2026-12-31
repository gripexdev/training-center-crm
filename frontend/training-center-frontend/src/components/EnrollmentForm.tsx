import React, { useState, useEffect } from 'react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Dialog, DialogFooter } from './ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import type { Enrollment, Student } from '../types'

interface CourseSimple {
  id: number
  title: string
}

interface GroupSimple {
  id: number
  name: string
}

interface EnrollmentFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  enrollment?: Enrollment | null
  students: Student[]
  courses: CourseSimple[]
  groups: GroupSimple[]
  onSubmit: (data: Partial<Enrollment>) => void
}

export const EnrollmentForm: React.FC<EnrollmentFormProps> = ({ open, onOpenChange, enrollment, students, courses, groups, onSubmit }) => {
  const [studentId, setStudentId] = useState(enrollment?.studentId?.toString() ?? '')
  const [courseId, setCourseId] = useState(enrollment?.courseId?.toString() ?? '')
  const [groupId, setGroupId] = useState(enrollment?.groupId?.toString() ?? '')
  const [enrollmentDate, setEnrollmentDate] = useState(enrollment?.enrollmentDate?.split('T')[0] ?? new Date().toISOString().split('T')[0])
  const [status, setStatus] = useState(enrollment?.status ?? 'ACTIVE')
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    setStudentId(enrollment?.studentId?.toString() ?? '')
    setCourseId(enrollment?.courseId?.toString() ?? '')
    setGroupId(enrollment?.groupId?.toString() ?? '')
    setEnrollmentDate(enrollment?.enrollmentDate?.split('T')[0] ?? new Date().toISOString().split('T')[0])
    setStatus(enrollment?.status ?? 'ACTIVE')
    setErrors({})
  }, [enrollment])

  // Reset form state when modal closes
  useEffect(() => {
    if (!open) {
      setStudentId('')
      setCourseId('')
      setGroupId('')
      setEnrollmentDate(new Date().toISOString().split('T')[0])
      setStatus('ACTIVE')
      setErrors({})
    }
  }, [open])


  const validate = (): boolean => {
    const e: Record<string, string> = {}
    if (!studentId) e.studentId = 'Student is required'
    if (!courseId) e.courseId = 'Course is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    onSubmit({
      studentId: studentId ? Number(studentId) : undefined,
      courseId: courseId ? Number(courseId) : undefined,
      groupId: groupId ? Number(groupId) : undefined,
      enrollmentDate, status
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange} title={enrollment ? 'Edit Enrollment' : 'Create Enrollment'}>
      <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto">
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
            <label className="text-sm font-medium text-foreground mb-1.5 block">Course *</label>
            <Select value={courseId} onValueChange={setCourseId}>
              <SelectTrigger><SelectValue placeholder="Select course" /></SelectTrigger>
              <SelectContent>
                {courses.map(c => (
                  <SelectItem key={c.id} value={String(c.id)}>
                    {c.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.courseId && <p className="text-xs text-error-dark mt-1">{errors.courseId}</p>}
          </div>
        </div>
        <div>
          <label className="text-sm font-medium text-foreground mb-1.5 block">Group</label>
          <Select value={groupId} onValueChange={setGroupId}>
            <SelectTrigger><SelectValue placeholder="Select group (optional)" /></SelectTrigger>
            <SelectContent>
              {groups.map(g => (
                <SelectItem key={g.id} value={String(g.id)}>
                  {g.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Enrollment Date</label>
            <Input value={enrollmentDate} onChange={(e) => setEnrollmentDate(e.target.value)} type="date" />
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
        </div>
        <DialogFooter>
          <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button type="submit">{enrollment ? 'Save Changes' : 'Create Enrollment'}</Button>
        </DialogFooter>
      </form>
    </Dialog>
  )
}