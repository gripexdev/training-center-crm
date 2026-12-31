import React, { useState, useEffect } from 'react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Dialog, DialogFooter } from './ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import type { Lead } from '../types'

interface LeadFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  lead?: Lead | null
  onSubmit: (data: Partial<Lead>) => void
}

export const LeadForm: React.FC<LeadFormProps> = ({ open, onOpenChange, lead, onSubmit }) => {
  const [firstName, setFirstName] = useState(lead?.firstName ?? '')
  const [lastName, setLastName] = useState(lead?.lastName ?? '')
  const [email, setEmail] = useState(lead?.email ?? '')
  const [phone, setPhone] = useState(lead?.phone ?? '')
  const [company, setCompany] = useState(lead?.company ?? '')
  const [position, setPosition] = useState(lead?.position ?? '')
  const [source, setSource] = useState(lead?.source ?? 'WEBSITE')
  const [status, setStatus] = useState(lead?.status ?? 'NEW')
  const [notes, setNotes] = useState(lead?.notes ?? '')
  const [lostReason, setLostReason] = useState(lead?.lostReason ?? '')
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    setFirstName(lead?.firstName ?? '')
    setLastName(lead?.lastName ?? '')
    setEmail(lead?.email ?? '')
    setPhone(lead?.phone ?? '')
    setCompany(lead?.company ?? '')
    setPosition(lead?.position ?? '')
    setSource(lead?.source ?? 'WEBSITE')
    setStatus(lead?.status ?? 'NEW')
    setNotes(lead?.notes ?? '')
    setLostReason(lead?.lostReason ?? '')
    setErrors({})
  }, [lead])

  // Reset form state when modal closes
  useEffect(() => {
    if (!open) {
      setFirstName('')
      setLastName('')
      setEmail('')
      setPhone('')
      setCompany('')
      setPosition('')
      setSource('WEBSITE')
      setStatus('NEW')
      setNotes('')
      setLostReason('')
      setErrors({})
    }
  }, [open])


  const validate = (): boolean => {
    const e: Record<string, string> = {}
    if (!firstName.trim()) e.firstName = 'First name is required'
    if (!lastName.trim()) e.lastName = 'Last name is required'
    if (!email.trim()) e.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = 'Invalid email format'
    if (!company.trim()) e.company = 'Company is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    onSubmit({
      firstName, lastName, email, phone, company, position, source, status,
      assignedTo: lead?.assignedTo,
      followUpDate: lead?.followUpDate,
      expectedConversionDate: lead?.expectedConversionDate,
      notes,
      lostReason: status === 'LOST' ? lostReason : undefined
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange} title={lead ? 'Edit Lead' : 'Add Lead'}>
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
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Email *</label>
            <Input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="john@example.com" />
            {errors.email && <p className="text-xs text-error-dark mt-1">{errors.email}</p>}
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Phone</label>
            <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+212 6 00 00 00" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Company *</label>
            <Input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Tech Solutions SARL" />
            {errors.company && <p className="text-xs text-error-dark mt-1">{errors.company}</p>}
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Position</label>
            <Input value={position} onChange={(e) => setPosition(e.target.value)} placeholder="IT Manager" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Source</label>
            <Select value={source} onValueChange={setSource}>
              <SelectTrigger><SelectValue placeholder="Select source" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="WEBSITE">Website</SelectItem>
                <SelectItem value="REFERRAL">Referral</SelectItem>
                <SelectItem value="SOCIAL_MEDIA">Social Media</SelectItem>
                <SelectItem value="CAMPAIGN">Marketing Campaign</SelectItem>
                <SelectItem value="EVENT">Event</SelectItem>
                <SelectItem value="CONTACT_FORM">Contact Form</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Status</label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="NEW">New</SelectItem>
                <SelectItem value="CONTACTED">Contacted</SelectItem>
                <SelectItem value="QUALIFIED">Qualified</SelectItem>
                <SelectItem value="PROPOSAL_SENT">Proposal Sent</SelectItem>
                <SelectItem value="CLOSED_WON">Closed Won</SelectItem>
                <SelectItem value="CLOSED_LOST">Closed Lost</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div>
          <label className="text-sm font-medium text-foreground mb-1.5 block">Notes</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Additional notes..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#A4E45B]"
            rows={3}
          />
        </div>
        {status === 'CLOSED_LOST' && (
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Lost Reason</label>
            <Input value={lostReason} onChange={(e) => setLostReason(e.target.value)} placeholder="Reason for loss..." />
          </div>
        )}
        <DialogFooter>
          <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button type="submit">{lead ? 'Save Changes' : 'Create Lead'}</Button>
        </DialogFooter>
      </form>
    </Dialog>
  )
}