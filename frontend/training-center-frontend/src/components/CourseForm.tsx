import React, { useState, useEffect } from 'react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Dialog, DialogFooter } from './ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import type { Course } from '../types'

interface CourseFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  course?: Course | null
  onSubmit: (data: Partial<Course>) => void
}

export const CourseForm: React.FC<CourseFormProps> = ({ open, onOpenChange, course, onSubmit }) => {
  const [title, setTitle] = useState(course?.title ?? '')
  const [description, setDescription] = useState(course?.description ?? '')
  const [category, setCategory] = useState(course?.category ?? '')
  const [status, setStatus] = useState(course?.status ?? 'ACTIVE')
  const [price, setPrice] = useState(course?.priceMad !== undefined ? String(course.priceMad) : '')
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    setTitle(course?.title ?? '')
    setDescription(course?.description ?? '')
    setCategory(course?.category ?? '')
    setStatus(course?.status ?? 'ACTIVE')
    setPrice(course?.priceMad !== undefined ? String(course.priceMad) : '')
    setErrors({})
  }, [course])

  // Reset form state when modal closes
  useEffect(() => {
    if (!open) {
      setTitle('')
      setDescription('')
      setCategory('')
      setStatus('ACTIVE')
      setPrice('')
      setErrors({})
    }
  }, [open])


  const validate = (): boolean => {
    const e: Record<string, string> = {}
    if (!title.trim()) e.title = 'Course title is required'
    if (!description.trim()) e.description = 'Description is required'
    if (!price.trim()) e.price = 'Price is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    onSubmit({ title, description, category, status, priceMad: parseFloat(price) || 0 })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange} title={course ? 'Edit Course' : 'Add Course'}>
      <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto">
        <div>
          <label className="text-sm font-medium text-foreground mb-1.5 block">Course Title *</label>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Arabic Language 101" />
          {errors.title && <p className="text-xs text-error-dark mt-1">{errors.title}</p>}
        </div>
        <div>
          <label className="text-sm font-medium text-foreground mb-1.5 block">Description *</label>
          <Input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Learn Arabic from scratch..." />
          {errors.description && <p className="text-xs text-error-dark mt-1">{errors.description}</p>}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Price (MAD)</label>
            <Input value={price} onChange={(e) => setPrice(e.target.value)} type="number" placeholder="5000" />
            {errors.price && <p className="text-xs text-error-dark mt-1">{errors.price}</p>}
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Category</label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Language">Language</SelectItem>
                <SelectItem value="Coding">Coding</SelectItem>
                <SelectItem value="Vocational">Vocational</SelectItem>
                <SelectItem value="Professional">Professional</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Status</label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="ACTIVE">Active</SelectItem>
                <SelectItem value="COMPLETED">Completed</SelectItem>
                <SelectItem value="CANCELLED">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button type="submit">{course ? 'Save Changes' : 'Create Course'}</Button>
        </DialogFooter>
      </form>
    </Dialog>
  )
}