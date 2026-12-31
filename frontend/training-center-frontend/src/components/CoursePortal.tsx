import React, { useEffect, useState } from 'react'
import { useAuth } from './AuthContext'
import { GraduationCap, Plus } from 'lucide-react'
import { StudentCourseGrid } from './StudentCourseGrid'
import { CourseDetailView } from './CourseDetailView'
import { CourseSectionManager } from './CourseSectionManager'
import { Button } from './ui/button'
import { Dialog, DialogFooter } from './ui/dialog'
import { Input } from './ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { isEditorRole } from '../types/courseSection'

interface CourseAPI {
  id: number; title: string; description: string; category: string; level: string; status: string; trainerId: number | null
}

interface CreateCourseDialogProps {
  isOpen: boolean
  onClose: () => void
  trainerId: number | null
  onCourseCreated: (courseId: number, courseTitle: string) => void
}

interface CoursePortalProps {
  isEditor?: boolean
  onEditCourse?: (courseId: number, title?: string) => void
  trainerCourseIds?: number[]
}

export const CreateCourseDialog: React.FC<CreateCourseDialogProps> = ({ isOpen, onClose, trainerId, onCourseCreated }) => {
  const { token } = useAuth()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('Coding')
  const [level, setLevel] = useState('Beginner')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    if (!title.trim() || !trainerId) return

    setLoading(true)
    try {
      const response = await fetch('/api/courses', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          title,
          description,
          category,
          level,
          trainerId,
          status: 'ACTIVE',
          durationWeeks: 4,
          durationHours: 40,
          capacity: 30,
          priceMad: 5000
        })
      })

      if (response.ok) {
        const newCourse = await response.json()
        onCourseCreated(newCourse.id, newCourse.title)
        onClose()
      } else {
        console.error('Failed to create course:', response.status)
      }
    } catch (error) {
      console.error('Error creating course:', error)
    } finally {
      setLoading(false)
    }
  }

  const categories = ['Coding', 'Language', 'Vocational', 'Professional']
  const levels = ['Beginner', 'Intermediate', 'Advanced']

  return (
    <Dialog open={isOpen} onOpenChange={onClose} title="Create New Course">
      <div className="space-y-4">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-foreground mb-2">
            Course Title
          </label>
          <Input
            id="title"
            placeholder="e.g., Advanced JavaScript"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-2"
          />
        </div>
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-foreground mb-2">
            Description
          </label>
          <Input
            id="description"
            placeholder="Course description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="mt-2"
          />
        </div>
        <div>
          <label htmlFor="category" className="block text-sm font-medium text-foreground mb-2">
            Category
          </label>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="mt-2">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map(cat => (
                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <label htmlFor="level" className="block text-sm font-medium text-foreground mb-2">
            Level
          </label>
          <Select value={level} onValueChange={setLevel}>
            <SelectTrigger className="mt-2">
              <SelectValue placeholder="Select level" />
            </SelectTrigger>
            <SelectContent>
              {levels.map(lev => (
                <SelectItem key={lev} value={lev}>{lev}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <DialogFooter>
        <Button variant="ghost" onClick={onClose}>Cancel</Button>
        <Button onClick={handleSubmit} disabled={loading || !title.trim()}>
          {loading ? 'Creating...' : 'Create Course'}
        </Button>
      </DialogFooter>
    </Dialog>
  )
}

const CoursePortal: React.FC<CoursePortalProps> = ({ isEditor: editorProp, onEditCourse, trainerCourseIds }) => {
  const { token, userRole, userEmail } = useAuth()
  // Use prop if provided, otherwise derive from user role
  const editor = editorProp !== undefined ? editorProp : isEditorRole(userRole)
  const [courses, setCourses] = useState<any[]>([])
  const [enrollments, setEnrollments] = useState<any[]>([])
  const [trainerId, setTrainerId] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedCourseId, setSelectedCourseId] = useState<number | null>(null)
  const [selectedCourseTitle, setSelectedCourseTitle] = useState<string>('')
  const [editingCourse, setEditingCourse] = useState(false)
  const [showCreateNew, setShowCreateNew] = useState(false)

  useEffect(() => {
    const load = async () => {
      if (!token) return
      try {
        // If trainerCourseIds is provided (from parent), use it directly
        if (editor && userRole === 'TRAINER' && trainerCourseIds && trainerCourseIds.length > 0) {
          // Fetch trainer info to get trainerId
          if (userEmail) {
            const trainerRes = await fetch(`/api/trainers/by-email?email=${encodeURIComponent(userEmail)}`, {
              headers: { 'Authorization': `Bearer ${token}` }
            })
            if (trainerRes.ok) {
              const trainer = await trainerRes.json()
              setTrainerId(trainer.id)
            }
          }
          // Fetch courses and filter to trainer's courses
          const res = await fetch('/api/courses', { headers: { 'Authorization': `Bearer ${token}` } })
          if (res.ok) {
            const all: CourseAPI[] = await res.json()
            const trainerCourses = all.filter(c => trainerCourseIds.includes(c.id))
            setCourses(trainerCourses.map(c => ({
              id: c.id, title: c.title, description: c.description,
              category: c.category, level: c.level, status: c.status, trainerId: c.trainerId
            })))
            // Load enrollments for trainer's courses to show student stats
            const allEnrollments = await Promise.all(
              trainerCourses.map(c => fetch(`/api/enrollments/course/${c.id}`, {
                headers: { 'Authorization': `Bearer ${token}` }
              }).then(r => r.ok ? r.json() : []))
            )
            const combinedEnrollments = allEnrollments.flat()
            setEnrollments(combinedEnrollments)
          }
          setLoading(false)
          return
        }

        const res = await fetch('/api/courses', { headers: { 'Authorization': `Bearer ${token}` } })
        if (res.ok) {
          const all: CourseAPI[] = await res.json()
          // For trainers, filter to courses they teach
          if (editor && userRole === 'TRAINER' && userEmail) {
            // Get trainer's user id to match trainerId
            const trainerRes = await fetch(`/api/trainers/by-email?email=${encodeURIComponent(userEmail)}`, {
              headers: { 'Authorization': `Bearer ${token}` }
            })
            if (trainerRes.ok) {
              const trainer = await trainerRes.json()
              const tid = trainer.id
              setTrainerId(tid)
              const trainerCourses = all.filter(c => c.trainerId === tid)
              setCourses(trainerCourses.map(c => ({
                id: c.id, title: c.title, description: c.description,
                category: c.category, level: c.level, status: c.status, trainerId: c.trainerId
              })))
              // Load enrollments for trainer's courses to show student stats
              const allEnrollments = await Promise.all(
                trainerCourses.map(c => fetch(`/api/enrollments/course/${c.id}`, {
                  headers: { 'Authorization': `Bearer ${token}` }
                }).then(r => r.ok ? r.json() : []))
              )
              const combinedEnrollments = allEnrollments.flat()
              setEnrollments(combinedEnrollments)
            }
          } else {
            setCourses(all.map(c => ({ id: c.id, title: c.title, description: c.description, category: c.category, level: c.level, status: c.status, trainerId: c.trainerId })))
          }
        }
        // Students: filter to enrolled courses
        if (!editor && userEmail) {
          const sRes = await fetch(`/api/students/by-email?email=${encodeURIComponent(userEmail)}`, { headers: { 'Authorization': `Bearer ${token}` } })
          if (sRes.ok) {
            const s = await sRes.json()
            const eRes = await fetch(`/api/enrollments/student/${s.id}`, { headers: { 'Authorization': `Bearer ${token}` } })
            if (eRes.ok) {
              const ens = await eRes.json()
              setEnrollments(ens)
              const ids = ens.map((e: any) => e.courseId)
              setCourses(prev => prev.filter(c => ids.includes(c.id)))
            }
          }
        }
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [token, editor, userEmail, userRole, trainerCourseIds])

  if (loading) {
    return <div className="flex items-center justify-center py-16"><div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full" /></div>
  }

  if (selectedCourseId) {
    if (editingCourse && editor) {
      return <CourseSectionManager courseId={selectedCourseId} courseTitle={selectedCourseTitle} onBack={() => setSelectedCourseId(null)} />
    }
    return (
      <CourseDetailView
        courseId={selectedCourseId}
        courseTitle={selectedCourseTitle}
        onBack={() => { setSelectedCourseId(null); setSelectedCourseTitle(''); setEditingCourse(false) }}
        isEditor={editor}
        onEdit={() => setEditingCourse(true)}
      />
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <GraduationCap className="w-6 h-6" /> {editor ? 'Course Content Manager' : 'My Courses'}
          </h1>
          <p className="text-secondary">{editor ? 'Create and manage course sections and content' : 'Continue your learning journey'}</p>
        </div>
        {editor && (
          <Button
            onClick={() => setShowCreateNew(true)}
            className="gap-2"
          >
            <Plus className="w-4 h-4" /> Create New
          </Button>
        )}
      </div>

      {/* Create New Course Dialog */}
      {showCreateNew && editor && (
        <CreateCourseDialog
          isOpen={showCreateNew}
          onClose={() => setShowCreateNew(false)}
          trainerId={trainerId}
          onCourseCreated={(courseId, courseTitle) => {
            setSelectedCourseId(courseId)
            setSelectedCourseTitle(courseTitle)
            setEditingCourse(false)
          }}
        />
      )}

      <StudentCourseGrid
        courses={courses}
        enrollments={enrollments}
        isEditor={editor}
        onSelectCourse={(id, title) => {
          const c = courses.find(x => x.id === id)
          setSelectedCourseId(id)
          setSelectedCourseTitle(c?.title || title || '')
          setEditingCourse(false)
        }}
        onEditCourse={onEditCourse || ((id, title = '') => {
          const c = courses.find(x => x.id === id)
          setSelectedCourseId(id)
          setSelectedCourseTitle(c?.title || title || '')
          setEditingCourse(true)
        })}
      />
    </div>
  )
}

export default CoursePortal