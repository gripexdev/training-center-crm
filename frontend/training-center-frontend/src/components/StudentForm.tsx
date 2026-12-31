import React, { useState, useEffect, useCallback } from 'react'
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

  // Reset form when student changes or modal reopens
  useEffect(() => {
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
      setFirstName('')
      setLastName('')
      setEmail('')
      setPhone('')
      setCity('')
      setLevel('')
      setErrors({})
    }
  }, [open])

  const validate = useCallback((): boolean => {
    const e: Record<string, string> = {}
    if (!firstName.trim() || firstName.trim().length > 100) {
      e.firstName = 'First name is required (max 100 characters)'
    }
    if (!lastName.trim() || lastName.trim().length > 100) {
      e.lastName = 'Last name is required (max 100 characters)'
    }
    if (email && (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
      e.email = 'Email must be valid and max 254 characters'
    }
    if (phone && (phone.length > 25 || !/^\+?[\d\s\-()]{7,}$/.test(phone))) {
      e.phone = 'Phone must be valid and max 25 characters'
    }
    if (city && city.length > 100) {
      e.city = 'City must be max 100 characters'
    }
    if (level && level.length > 50) {
      e.level = 'Level must be max 50 characters'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }, [firstName, lastName, email, phone, city, level])

  const handleSubmit = useCallback((ev: React.FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    onSubmit({ firstName, lastName, email, phone, city, level })
    onOpenChange(false)
  }, [validate, onSubmit, firstName, lastName, email, phone, city, level, onOpenChange])

  return (
    <Dialog open={open} onOpenChange={onOpenChange} title={student ? 'Edit Student' : 'Add Student'}>
      <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="student-first-name" className="text-sm font-medium text-foreground mb-1.5 block">
              First Name *
            </label>
            <Input
              id="student-first-name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="Ahmed"
              maxLength={100}
              aria-describedby="first-name-hint"
              aria-required="true"
            />
            <small id="first-name-hint" className="text-xs text-secondary block mt-1">
              Student's given name
            </small>
            {errors.firstName && (
              <p id="first-name-error" className="text-xs text-error-dark mt-1" role="alert">
                {errors.firstName}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="student-last-name" className="text-sm font-medium text-foreground mb-1.5 block">
              Last Name *
            </label>
            <Input
              id="student-last-name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Elami"
              maxLength={100}
              aria-describedby="last-name-hint"
              aria-required="true"
            />
            <small id="last-name-hint" className="text-xs text-secondary block mt-1">
              Student's family name
            </small>
            {errors.lastName && (
              <p id="last-name-error" className="text-xs text-error-dark mt-1" role="alert">
                {errors.lastName}
              </p>
            )}
          </div>
        </div>
        <div>
          <label htmlFor="student-email" className="text-sm font-medium text-foreground mb-1.5 block">
            Email
          </label>
          <Input
            id="student-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ahmed@example.com"
            maxLength={254}
            aria-describedby="email-hint"
          />
          <small id="email-hint" className="text-xs text-secondary block mt-1">
            Email address for communication
          </small>
          {errors.email && (
            <p id="email-error" className="text-xs text-error-dark mt-1" role="alert">
              {errors.email}
            </p>
          )}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="student-phone" className="text-sm font-medium text-foreground mb-1.5 block">
              Phone
            </label>
            <Input
              id="student-phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+212 6 00 00 00"
              maxLength={25}
              aria-describedby="phone-hint"
            />
            <small id="phone-hint" className="text-xs text-secondary block mt-1">
              International format preferred
            </small>
            {errors.phone && (
              <p id="phone-error" className="text-xs text-error-dark mt-1" role="alert">
                {errors.phone}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="student-city" className="text-sm font-medium text-foreground mb-1.5 block">
              City
            </label>
            <Input
              id="student-city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Casablanca"
              maxLength={100}
              aria-describedby="city-hint"
            />
            <small id="city-hint" className="text-xs text-secondary block mt-1">
              City of residence
            </small>
            {errors.city && (
              <p id="city-error" className="text-xs text-error-dark mt-1" role="alert">
                {errors.city}
              </p>
            )}
          </div>
        </div>
        <div>
          <label htmlFor="student-level" className="text-sm font-medium text-foreground mb-1.5 block">
            Level
          </label>
          <Input
            id="student-level"
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            placeholder="Beginner"
            maxLength={50}
            aria-describedby="level-hint"
          />
          <small id="level-hint" className="text-xs text-secondary block mt-1">
            Current skill level (e.g., Beginner, Intermediate, Advanced)
          </small>
          {errors.level && (
            <p id="level-error" className="text-xs text-error-dark mt-1" role="alert">
              {errors.level}
            </p>
          )}
        </div>
        <DialogFooter>
          <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="submit" aria-describedby="submit-hint">
            {student ? 'Save Changes' : 'Create Student'}
          </Button>
          <span id="submit-hint" className="sr-only">
            Submit the student form
          </span>
        </DialogFooter>
      </form>
    </Dialog>
  )
}