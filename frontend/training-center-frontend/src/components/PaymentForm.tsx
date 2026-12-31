import React, { useState, useEffect } from 'react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Dialog, DialogFooter } from './ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import type { Payment, Student } from '../types'

interface PaymentFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  payment?: Payment | null
  students: Student[]
  onSubmit: (data: Partial<Payment>) => void
}

export const PaymentForm: React.FC<PaymentFormProps> = ({ open, onOpenChange, payment, students, onSubmit }) => {
  const [studentId, setStudentId] = useState(payment?.studentId?.toString() ?? '')
  const [amountMad, setAmountMad] = useState(payment?.amountMad ? String(payment.amountMad) : '')
  const [status, setStatus] = useState(payment?.status ?? 'PENDING')
  const [paymentDate, setPaymentDate] = useState(payment?.paymentDate?.split('T')[0] ?? '')
  const [notes, setNotes] = useState(payment?.notes ?? '')
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    setStudentId(payment?.studentId?.toString() ?? '')
    setStatus(payment?.status ?? 'PENDING')
    setPaymentDate(payment?.paymentDate?.split('T')[0] ?? '')
    setNotes(payment?.notes ?? '')
    setErrors({})
  }, [payment])

  // Reset form state when modal closes
  useEffect(() => {
    if (!open) {
      setStudentId('')
      setAmountMad('')
      setStatus(payment?.status ?? 'PENDING')
      setPaymentDate('')
      setNotes('')
      setErrors({})
    }
  }, [open])


  const validate = (): boolean => {
    const e: Record<string, string> = {}
    if (!studentId) e.studentId = 'Student is required'
    if (!amountMad) e.amountMad = 'Amount is required'
    else if (isNaN(Number(amountMad)) || Number(amountMad) <= 0) e.amountMad = 'Amount must be a positive number'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    onSubmit({
      studentId: studentId ? Number(studentId) : undefined,
      amountMad: Number(amountMad), status, paymentDate, notes
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange} title={payment ? 'Edit Payment' : 'Add Payment'}>
      <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto">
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
          <label className="text-sm font-medium text-foreground mb-1.5 block">Amount (MAD) *</label>
          <Input value={amountMad} onChange={(e) => setAmountMad(e.target.value)} type="number" placeholder="5000" />
          {errors.amountMad && <p className="text-xs text-error-dark mt-1">{errors.amountMad}</p>}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Status</label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="PENDING">Pending</SelectItem>
                <SelectItem value="PAID">Paid</SelectItem>
                <SelectItem value="OVERDUE">Overdue</SelectItem>
                <SelectItem value="CANCELLED">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Payment Date</label>
            <Input value={paymentDate} onChange={(e) => setPaymentDate(e.target.value)} type="date" />
          </div>
        </div>
        <div>
          <label className="text-sm font-medium text-foreground mb-1.5 block">Notes</label>
          <Input value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Additional notes..." />
        </div>
        <DialogFooter>
          <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button type="submit">{payment ? 'Save Changes' : 'Create Payment'}</Button>
        </DialogFooter>
      </form>
    </Dialog>
  )
}