import React, { useState, useEffect } from 'react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Dialog, DialogFooter } from './ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import type { Trainer } from '../types'

interface TrainerFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  trainer?: Trainer | null
  onSubmit: (data: Partial<Trainer>) => void
}

export const TrainerForm: React.FC<TrainerFormProps> = ({ open, onOpenChange, trainer, onSubmit }) => {
  const [firstName, setFirstName] = useState(trainer?.firstName ?? '')
  const [lastName, setLastName] = useState(trainer?.lastName ?? '')
  const [email, setEmail] = useState(trainer?.email ?? '')
  const [phone, setPhone] = useState(trainer?.phone ?? '')
  const [specialization, setSpecialization] = useState(trainer?.specialization ?? '')
  const [bio, setBio] = useState(trainer?.bio ?? '')
  const [hireDate, setHireDate] = useState(trainer?.hireDate?.split('T')[0] ?? '')
  const [status, setStatus] = useState(trainer?.status ?? 'ACTIVE')
  const [salary, setSalary] = useState(trainer?.salaryMad ? String(trainer.salaryMad) : '')
  const [workingSchedule, setWorkingSchedule] = useState(trainer?.workingSchedule ?? '')
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    setFirstName(trainer?.firstName ?? '')
    setLastName(trainer?.lastName ?? '')
    setEmail(trainer?.email ?? '')
    setPhone(trainer?.phone ?? '')
    setSpecialization(trainer?.specialization ?? '')
    setBio(trainer?.bio ?? '')
    setHireDate(trainer?.hireDate?.split('T')[0] ?? '')
    setStatus(trainer?.status ?? 'ACTIVE')
    setSalary(trainer?.salaryMad ? String(trainer.salaryMad) : '')
    setWorkingSchedule(trainer?.workingSchedule ?? '')
    setErrors({})
  }, [trainer])

  // Reset form state when modal closes
  useEffect(() => {
    if (!open) {
      setFirstName('')
      setLastName('')
      setEmail('')
      setPhone('')
      setSpecialization('')
      setBio('')
      setHireDate('')
      setStatus('ACTIVE')
      setSalary('')
      setWorkingSchedule('')
      setErrors({})
    }
  }, [open])


  const validate = (): boolean => {
    const e: Record<string, string> = {}
    if (!firstName.trim()) e.firstName = 'First name is required'
    if (!lastName.trim()) e.lastName = 'Last name is required'
    if (!email.trim()) e.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = 'Invalid email format'
    if (!phone.trim()) e.phone = 'Phone is required'
    if (!specialization.trim()) e.specialization = 'Specialization is required'
    if (!salary.trim()) e.salary = 'Salary is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    onSubmit({
      firstName, lastName, email, phone, specialization, bio,
      hireDate, status, salaryMad: parseFloat(salary) || 0, workingSchedule
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange} title={trainer ? 'Edit Trainer' : 'Add Trainer'}>
      <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">First Name *</label>
            <Input value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="John" />
            {errors.firstName && <p className="text-xs text-error-dark mt-1">{errors.firstName}</p>}
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Last Name *</label>
            <Input value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Doe" />
            {errors.lastName && <p className="text-xs text-error-dark mt-1">{errors.lastName}</p>}
          </div>
        </div>
        <div>
          <label className="text-sm font-medium text-foreground mb-1.5 block">Email *</label>
          <Input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="john.doe@example.com" />
          {errors.email && <p className="text-xs text-error-dark mt-1">{errors.email}</p>}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Phone *</label>
            <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+212 6 00 00 00" />
            {errors.phone && <p className="text-xs text-error-dark mt-1">{errors.phone}</p>}
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Specialization *</label>
            <Input value={specialization} onChange={(e) => setSpecialization(e.target.value)} placeholder="Full Stack Development" />
            {errors.specialization && <p className="text-xs text-error-dark mt-1">{errors.specialization}</p>}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Hire Date</label>
            <Input value={hireDate} onChange={(e) => setHireDate(e.target.value)} type="date" />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Status</label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="ACTIVE">Active</SelectItem>
                <SelectItem value="INACTIVE">Inactive</SelectItem>
                <SelectItem value="ON_LEAVE">On Leave</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div>
          <label className="text-sm font-medium text-foreground mb-1.5 block">Bio</label>
          <Input value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Experienced trainer with 10+ years..." />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Salary (MAD) *</label>
            <Input value={salary} onChange={(e) => setSalary(e.target.value)} type="number" placeholder="35000" />
            {errors.salary && <p className="text-xs text-error-dark mt-1">{errors.salary}</p>}
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Working Schedule</label>
            <Input value={workingSchedule} onChange={(e) => setWorkingSchedule(e.target.value)} placeholder="9:00 - 18:00" />
          </div>
        </div>
        <DialogFooter>
          <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button type="submit">{trainer ? 'Save Changes' : 'Create Trainer'}</Button>
        </DialogFooter>
      </form>
    </Dialog>
  )
}