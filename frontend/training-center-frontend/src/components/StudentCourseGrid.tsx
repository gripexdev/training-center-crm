import React, { useMemo } from 'react'
import { motion } from 'framer-motion'
import { BookOpen, ChevronRight, Users, BarChart3 } from 'lucide-react'
import { Card, CardContent } from './ui/card'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { Progress } from './ui/progress'

interface Course {
  id: number
  title: string
  description: string
  category: string
  level: string
  status: string
  trainerId?: number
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
  onSelectCourse: (courseId: number, title?: string) => void
  onEditCourse?: (courseId: number, title?: string) => void
  isEditor?: boolean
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

export const StudentCourseGrid: React.FC<StudentCourseGridProps> = ({
  courses,
  enrollments,
  onSelectCourse,
  onEditCourse,
  isEditor = false,
}) => {
  const filteredCourses = useMemo(() => courses, [courses])

  const getProgress = (courseId: number) => {
    const enrollment = enrollments.find(e => e.courseId === courseId)
    if (!enrollment) return 0
    const total = (enrollment.paidFeesMad || 0) + (enrollment.remainingFeesMad || 0)
    if (total === 0) return 0
    return Math.round(((enrollment.paidFeesMad || 0) / total) * 100)
  }

  const userEnrollments = (courseId: number) => enrollments.find(e => e.courseId === courseId)

  return (
    <div className="space-y-6">
      {/* Course Grid */}
      {filteredCourses.length === 0 ? (
        <div className="text-center py-16">
          <BookOpen className="w-12 h-12 text-[#EAEAEA] mx-auto mb-4" />
          <p className="text-[#858585]">
            {isEditor ? 'No courses found' : 'No courses found'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course, index) => {
            const progress = getProgress(course.id)
            const enrollment = userEnrollments(course.id)
            const instructorMode = isEditor && course.trainerId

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
                    <div className="absolute top-3 right-3 flex flex-col gap-1">
                      <Badge className={categoryColors[course.category] || 'bg-gray-100 text-gray-800'}>
                        {course.category || 'General'}
                      </Badge>
                      {course.level && (
                        <Badge className={levelColors[course.level] || 'bg-gray-50 text-gray-700'}>
                          {course.level}
                        </Badge>
                      )}
                      {instructorMode && (
                        <Badge className="bg-green-100 text-green-800 text-xs">
                          Your Course
                        </Badge>
                      )}
                    </div>
                  </div>
                  <CardContent className="p-5 flex-1 flex flex-col">
                    <h3 className="font-semibold text-[#111111] text-base leading-tight">{course.title}</h3>
                    <p className="text-xs text-[#858585] mt-2 line-clamp-2 flex-1">{course.description || 'No description available.'}</p>

                    {/* Progress or Instructor Stats */}
                    <div className="mt-4">
                      {isEditor && instructorMode && enrollment ? (
                        <div className="flex items-center gap-3 text-xs text-[#858585]">
                          <div className="flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            <span>{enrollment.paidFeesMad || 0} enrolled</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <BarChart3 className="w-3 h-3" />
                            <span>{progress}% complete</span>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="flex items-center justify-between text-xs text-[#858585] mb-1">
                            <span>Progress</span>
                            <span className="font-medium text-[#111111]">{progress}%</span>
                          </div>
                          <Progress value={progress} className="h-2" />
                        </>
                      )}
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#EAEAEA]">
                      <span className="text-xs text-[#858585]">
                        {isEditor && instructorMode
                          ? (enrollment?.status || 'In Progress')
                          : (enrollment?.status || 'Enrolled')}
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className={`gap-1 ${
                          isEditor && instructorMode
                            ? 'text-[#111111] hover:text-[#A4E45B]'
                            : 'text-[#111111] hover:text-[#A4E45B]'
                        }`}
                        onClick={(e) => {
                          e.stopPropagation()
                          if (isEditor && instructorMode && onEditCourse) {
                            onEditCourse(course.id, course.title)
                          } else {
                            onSelectCourse(course.id, course.title)
                          }
                        }}
                      >
                        {isEditor && instructorMode ? 'Edit' : 'Enter'}
                        <ChevronRight className="w-4 h-4" />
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