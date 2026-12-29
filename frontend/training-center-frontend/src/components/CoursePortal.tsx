import React, { useEffect, useState } from 'react'
import { useAuth } from './AuthContext'
import { GraduationCap } from 'lucide-react'
import { StudentCourseGrid } from './StudentCourseGrid'
import { CourseDetailView } from './CourseDetailView'
import { CourseSectionManager } from './CourseSectionManager'
import { isEditorRole } from '../types/courseSection'

interface CourseAPI {
  id: number; title: string; description: string; category: string; level: string; status: string; trainerId: number
}

export const CoursePortal: React.FC = () => {
  const { token, userRole, userEmail } = useAuth()
  const editor = isEditorRole(userRole)
  const [courses, setCourses] = useState<any[]>([])
  const [enrollments, setEnrollments] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCourseId, setSelectedCourseId] = useState<number | null>(null)
  const [selectedCourseTitle, setSelectedCourseTitle] = useState('')
  const [editingCourse, setEditingCourse] = useState(false)

  useEffect(() => {
    const load = async () => {
      if (!token) return
      try {
        const res = await fetch('/api/courses', { headers: { 'Authorization': `Bearer ${token}` } })
        if (res.ok) {
          const all: CourseAPI[] = await res.json()
          setCourses(all.map(c => ({ id: c.id, title: c.title, description: c.description, category: c.category, level: c.level, status: c.status })))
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
  }, [token, editor, userEmail])

  if (loading) {
    return <div className="flex items-center justify-center py-16"><div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full" /></div>
  }

  if (selectedCourseId) {
    if (editingCourse && editor) {
      return <CourseSectionManager courseId={selectedCourseId} courseTitle={selectedCourseTitle} onBack={() => setEditingCourse(false)} />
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
      <div>
        <h1 className="text-2xl font-bold text-[#111111] flex items-center gap-2">
          <GraduationCap className="w-6 h-6" /> {editor ? 'Course Content Manager' : 'My Courses'}
        </h1>
        <p className="text-secondary">{editor ? 'Create and manage course sections and content' : 'Continue your learning journey'}</p>
      </div>
      <StudentCourseGrid
        courses={courses}
        enrollments={enrollments}
        onSelectCourse={(id) => {
          const c = courses.find(x => x.id === id)
          setSelectedCourseId(id)
          setSelectedCourseTitle(c?.title || '')
        }}
      />
    </div>
  )
}

export default CoursePortal
