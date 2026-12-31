import React, { useMemo } from 'react'
import { motion } from 'framer-motion'
import { BookOpen, ChevronRight, Users, BarChart3 } from 'lucide-react'
import { Badge } from './ui/badge'
import { Progress } from './ui/progress'
import { Button } from './ui/button'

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
  Coding: 'bg-foreground text-accent',
  Language: 'bg-info/15 text-info-dark',
  Vocational: 'bg-muted/15 text-secondary',
  Professional: 'bg-warning/15 text-warning-dark',
}

const levelColors: Record<string, string> = {
  Beginner: 'bg-success/15 text-success-dark',
  Intermediate: 'bg-warning/15 text-warning-dark',
  Advanced: 'bg-error/15 text-error-dark',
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
          <BookOpen className="w-12 h-12 text-secondary mx-auto mb-4" />
          <p className="text-secondary">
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
                whileHover={{ y: -4 }}
                className="cursor-pointer"
                onClick={() => onSelectCourse(course.id)}
              >
                <div className="bg-material-strong backdrop-blur-md rounded-3xl border border-material-border shadow-material h-full flex flex-col overflow-hidden apple-press">
                  {/* Cover Graphic */}
                  <div className="h-32 bg-gradient-to-br from-[#111111] to-[#333333] relative flex items-center justify-center">
                    <BookOpen className="w-12 h-12 text-accent opacity-80" />
                    <div className="absolute top-3 right-3 flex flex-col gap-1">
                      <Badge className={categoryColors[course.category] || 'bg-material/50 text-secondary'}>
                        {course.category || 'General'}
                      </Badge>
                      {course.level && (
                        <Badge className={levelColors[course.level] || 'bg-muted/15 text-secondary'}>
                          {course.level}
                        </Badge>
                      )}
                      {instructorMode && (
                        <Badge className="bg-success/15 text-success-dark text-xs">
                          Your Course
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="font-system text-headline text-foreground text-base tracking-tight leading-tight">{course.title}</h3>
                    <p className="text-xs text-secondary mt-2 line-clamp-2 flex-1">{course.description || 'No description available.'}</p>

                    {/* Progress or Instructor Stats */}
                    <div className="mt-4">
                      {isEditor && instructorMode && enrollment ? (
                        <div className="flex items-center gap-3 text-xs text-secondary">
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
                          <div className="flex items-center justify-between text-xs text-secondary mb-1">
                            <span>Progress</span>
                            <span className="font-medium text-foreground">{progress}%</span>
                          </div>
                          <Progress value={progress} className="h-2" />
                        </>
                      )}
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-material-border">
                      <span className="text-xs text-secondary">
                        {isEditor && instructorMode
                          ? (enrollment?.status || 'In Progress')
                          : (enrollment?.status || 'Enrolled')}
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className={`gap-1 text-foreground hover:text-accent apple-press`}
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
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default StudentCourseGrid