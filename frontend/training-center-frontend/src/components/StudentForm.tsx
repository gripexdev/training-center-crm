import React, { useState, useEffect } from 'react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Dialog, DialogFooter } from './ui/dialog'
import type { Student } from '../types'

interface StudentFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  student?: Student | null
  onSubmit: (data: Partial<Student>) => void
}

export const StudentForm: React.FC<StudentFormProps> = ({ open, onOpenChange, student, onSubmit }) => {
  const [firstName, setFirstName] = useState(student?.firstName ?? '')
  const [lastName, setLastName] = useState(student?.lastName ?? '')
  const [email, setEmail] = useState(student?.email ?? '')
  const [phone, setPhone] = useState(student?.phone ?? '')
  const [city, setCity] = useState(student?.city ?? '')
  const [level, setLevel] = useState(student?.level ?? '')
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    // Reset form when student changes or modal reopens
    setFirstName(student?.firstName ?? '')
    setLastName(student?.lastName ?? '')
    setEmail(student?.email ?? '')
    setPhone(student?.phone ?? '')
    setCity(student?.city ?? '')
    setLevel(student?.level ?? '')
    setErrors({})
  }, [student])

  // Reset form state when modal closes and reopens
  useEffect(() => {
    if (!open) {
      // Reset to empty/default state when closing
      setFirstName('')
      setLastName('')
      setEmail('')
      setPhone('')
      setCity('')
      setLevel('')
      setErrors({})
    }
  }, [open])

  const validate = (): boolean => {
    const e: Record<string, string> = {}
    if (!firstName.trim()) e.firstName = 'First name is required'
    if (!lastName.trim()) e.lastName = 'Last name is required'
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Invalid email format'
    if (phone && !/^\+?[\d\s\-()]{7,}$/.test(phone)) e.phone = 'Invalid phone format'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    onSubmit({ firstName, lastName, email, phone, city, level })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange} title={student ? 'Edit Student' : 'Add Student'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">First Name *</label>
            <Input value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="Ahmed" />
            {errors.firstName && <p className="text-xs text-error-dark mt-1">{errors.firstName}</p>}
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Last Name *</label>
            <Input value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Elami" />
            {errors.lastName && <p className="text-xs text-error-dark mt-1">{errors.lastName}</p>}
          </div>
        </div>
        <div>
          <label className="text-sm font-medium text-foreground mb-1.5 block">Email</label>
          <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="ahmed@example.com" />
          {errors.email && <p className="text-xs text-error-dark mt-1">{errors.email}</p>}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Phone</label>
            <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+212600000000" />
            {errors.phone && <p className="text-xs text-error-dark mt-1">{errors.phone}</p>}
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">City</label>
            <Input value={city} onChange={(e) => setCity(e.target.value)} placeholder="Casablanca" />
          </div>
        </div>
        <div>
          <label className="text-sm font-medium text-foreground mb-1.5 block">Level</label>
          <Input value={level} onChange={(e) => setLevel(e.target.value)} placeholder="Beginner" />
        </div>
        <DialogFooter>
          <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button type="submit">{student ? 'Save Changes' : 'Create Student'}</Button>
        </DialogFooter>
      </form>
    </Dialog>
  )
}