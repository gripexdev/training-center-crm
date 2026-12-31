import React, { useState, useEffect, useCallback } from 'react'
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

  // Reset form when course changes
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

  const validate = useCallback((): boolean => {
    const e: Record<string, string> = {}
    if (!title.trim() || title.trim().length > 200) {
      e.title = 'Course title is required (max 200 characters)'
    }
    if (!description.trim() || description.trim().length > 2000) {
      e.description = 'Description is required (max 2000 characters)'
    }
    if (!price.trim() || price.length > 20) {
      e.price = 'Price is required'
    } else if (isNaN(parseFloat(price)) || parseFloat(price) < 0) {
      e.price = 'Price must be a valid non-negative number'
    } else if (parseFloat(price) > 999999999) {
      e.price = 'Price cannot exceed 999,999,999'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }, [title, description, price])

  const handleSubmit = useCallback((ev: React.FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    onSubmit({ title, description, category, status, priceMad: parseFloat(price) || 0 })
    onOpenChange(false)
  }, [validate, onSubmit, title, description, category, status, price, onOpenChange])

  return (
    <Dialog open={open} onOpenChange={onOpenChange} title={course ? 'Edit Course' : 'Add Course'}>
      <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto">
        <div>
          <label htmlFor="course-title" className="text-sm font-medium text-foreground mb-1.5 block">
            Course Title *
          </label>
          <Input
            id="course-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Arabic Language 101"
            maxLength={200}
            aria-describedby="title-hint"
            aria-required="true"
          />
          <small id="title-hint" className="text-xs text-secondary block mt-1">
            Enter the course name
          </small>
          {errors.title && (
            <p id="title-error" className="text-xs text-error-dark mt-1" role="alert">
              {errors.title}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="course-description" className="text-sm font-medium text-foreground mb-1.5 block">
            Description *
          </label>
          <Input
            id="course-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Learn Arabic from scratch..."
            maxLength={2000}
            aria-describedby="description-hint"
            aria-required="true"
          />
          <small id="description-hint" className="text-xs text-secondary block mt-1">
            Detailed description of the course content
          </small>
          {errors.description && (
            <p id="description-error" className="text-xs text-error-dark mt-1" role="alert">
              {errors.description}
            </p>
          )}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="course-price" className="text-sm font-medium text-foreground mb-1.5 block">
              Price (MAD) *
            </label>
            <Input
              id="course-price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              type="number"
              min="0"
              max="999999999"
              step="0.01"
              placeholder="5000"
              aria-describedby="price-hint"
              aria-required="true"
            />
            <small id="price-hint" className="text-xs text-secondary block mt-1">
              Price in Moroccan Dirham (MAD)
            </small>
            {errors.price && (
              <p id="price-error" className="text-xs text-error-dark mt-1" role="alert">
                {errors.price}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="course-category" className="text-sm font-medium text-foreground mb-1.5 block">
              Category
            </label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger id="course-category" aria-describedby="category-hint">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Language">Language</SelectItem>
                <SelectItem value="Coding">Coding</SelectItem>
                <SelectItem value="Vocational">Vocational</SelectItem>
                <SelectItem value="Professional">Professional</SelectItem>
              </SelectContent>
            </Select>
            <small id="category-hint" className="text-xs text-secondary block mt-1">
              Type of course
            </small>
          </div>
          <div>
            <label htmlFor="course-status" className="text-sm font-medium text-foreground mb-1.5 block">
              Status
            </label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger id="course-status" aria-describedby="status-hint">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ACTIVE">Active</SelectItem>
                <SelectItem value="COMPLETED">Completed</SelectItem>
                <SelectItem value="CANCELLED">Cancelled</SelectItem>
              </SelectContent>
            </Select>
            <small id="status-hint" className="text-xs text-secondary block mt-1">
              Current enrollment status
            </small>
          </div>
        </div>
        <DialogFooter>
          <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="submit" aria-describedby="submit-hint">
            {course ? 'Save Changes' : 'Create Course'}
          </Button>
          <span id="submit-hint" className="sr-only">
            Submit the course form
          </span>
        </DialogFooter>
      </form>
    </Dialog>
  )
}