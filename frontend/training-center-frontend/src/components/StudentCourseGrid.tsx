import React, { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Search, ChevronRight } from 'lucide-react'
import { Card, CardContent } from './ui/card'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Badge } from './ui/badge'
import { Progress } from './ui/progress'

interface Course {
  id: number
  title: string
  description: string
  category: string
  level: string
  status: string
  currentEnrollment?: number
  capacity?: number
}

interface Enrollment {
  id: number
  courseId: number
  status: string
  paidFeesMad: number
  remainingFeesMad: number
}

interface StudentCourseGridProps {
  courses: Course[]
  enrollments: Enrollment[]
  onSelectCourse: (courseId: number) => void
}

const categoryColors: Record<string, string> = {
  Coding: 'bg-[#111111] text-[#A4E45B]',
  Language: 'bg-blue-100 text-blue-800',
  Vocational: 'bg-purple-100 text-purple-800',
  Professional: 'bg-amber-100 text-amber-800',
}

const levelColors: Record<string, string> = {
  Beginner: 'bg-emerald-50 text-emerald-700',
  Intermediate: 'bg-amber-50 text-amber-700',
  Advanced: 'bg-rose-50 text-rose-700',
}

export const StudentCourseGrid: React.FC<StudentCourseGridProps> = ({ courses, enrollments, onSelectCourse }) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [filterCategory, setFilterCategory] = useState<string>('all')

  const categories = useMemo(() => {
    const cats = new Set(courses.map(c => c.category).filter(Boolean))
    return ['all', ...Array.from(cats)]
  }, [courses])

  const filteredCourses = useMemo(() => {
    return courses.filter(course => {
      const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (course.description || '').toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = filterCategory === 'all' || course.category === filterCategory
      return matchesSearch && matchesCategory
    })
  }, [courses, searchQuery, filterCategory])

  const getProgress = (courseId: number) => {
    const enrollment = enrollments.find(e => e.courseId === courseId)
    if (!enrollment) return 0
    const total = (enrollment.paidFeesMad || 0) + (enrollment.remainingFeesMad || 0)
    if (total === 0) return 0
    return Math.round(((enrollment.paidFeesMad || 0) / total) * 100)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#111111]">My Courses</h2>
          <p className="text-sm text-[#858585] mt-1">Continue your learning journey</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#858585]" />
            <Input
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 w-64"
            />
          </div>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="h-10 rounded-xl border border-[#EAEAEA] bg-white px-3 text-sm text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#A4E45B]"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat === 'all' ? 'All Categories' : cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Course Grid */}
      {filteredCourses.length === 0 ? (
        <div className="text-center py-16">
          <BookOpen className="w-12 h-12 text-[#EAEAEA] mx-auto mb-4" />
          <p className="text-[#858585]">No courses found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course, index) => {
            const progress = getProgress(course.id)
            const enrollment = enrollments.find(e => e.courseId === course.id)
            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(0,0,0,0.08)' }}
                className="cursor-pointer"
                onClick={() => onSelectCourse(course.id)}
              >
                <Card className="overflow-hidden h-full flex flex-col">
                  {/* Cover Graphic */}
                  <div className="h-32 bg-gradient-to-br from-[#111111] to-[#333333] relative flex items-center justify-center">
                    <BookOpen className="w-12 h-12 text-[#A4E45B] opacity-80" />
                    <div className="absolute top-3 right-3">
                      <Badge className={categoryColors[course.category] || 'bg-gray-100 text-gray-800'}>
                        {course.category || 'General'}
                      </Badge>
                    </div>
                    {course.level && (
                      <div className="absolute bottom-3 left-3">
                        <Badge className={levelColors[course.level] || 'bg-gray-50 text-gray-700'}>
                          {course.level}
                        </Badge>
                      </div>
                    )}
                  </div>
                  <CardContent className="p-5 flex-1 flex flex-col">
                    <h3 className="font-semibold text-[#111111] text-base leading-tight">{course.title}</h3>
                    <p className="text-xs text-[#858585] mt-2 line-clamp-2 flex-1">{course.description || 'No description available.'}</p>

                    {/* Progress */}
                    <div className="mt-4">
                      <div className="flex items-center justify-between text-xs text-[#858585] mb-1">
                        <span>Progress</span>
                        <span className="font-medium text-[#111111]">{progress}%</span>
                      </div>
                      <Progress value={progress} className="h-2" />
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#EAEAEA]">
                      <span className="text-xs text-[#858585]">
                        {enrollment?.status || 'Enrolled'}
                      </span>
                      <Button variant="ghost" size="sm" className="gap-1 text-[#111111] hover:text-[#A4E45B]">
                        Enter <ChevronRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default StudentCourseGrid