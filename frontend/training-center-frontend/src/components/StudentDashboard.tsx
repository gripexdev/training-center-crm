import React, { useEffect, useState } from 'react'
import { useAuth } from './AuthContext'
import { Calendar, User, GraduationCap, CreditCard } from 'lucide-react'
import { StatusBadge } from './shared/StatusBadge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import CoursePortal from './CoursePortal'
import { CourseSectionManager } from './CourseSectionManager'
import { StudentCourseGrid } from './StudentCourseGrid'
import { isEditorRole } from '../types/courseSection'

// API response types use snake_case (Spring REST default)
interface StudentAPI {
  id: number
  firstName: string
  lastName: string
  email: string
  phone: string
  level: string
  status: string
}

interface EnrollmentAPI {
  id: number
  studentId: number
  courseId: number
  groupId: number
  enrollmentDate: string
  status: string
  paidFeesMad: number
  remainingFeesMad: number
  installmentPlan: string | null
}

interface CourseAPI {
  id: number
  title: string
  description: string
  category: string
  level: string
  status: string
  trainerId: number
}

interface GroupAPI {
  id: number
  name: string
  description: string
  courseId: number
  trainerId: number
  startDate: string
  endDate: string
  status: string
  capacity: number
  currentStudents: number
}

interface AttendanceAPI {
  id: number
  studentId: number
  groupId: number
  sessionDate: string
  status: string
  notes: string | null
}

interface PaymentAPI {
  id: number
  studentId: number
  amountMad: number
  paymentMethod: string
  paymentDate: string
  dueDate: string
  status: string
  description: string | null
}

interface ConferenceAPI {
  id: number
  title: string
  meetingId: string
  scheduledDate: string
  durationMinutes: number
  status: 'SCHEDULED' | 'RUNNING' | 'ENDED' | 'CANCELLED'
  groupId: number | null
  bbbAttendeeUrl: string | null
  bbbModeratorUrl: string | null
}

// Internal UI types (camelCase)
interface Student {
  id: number
  firstName: string
  lastName: string
  email: string
  phone: string
  level: string
  status: string
}

interface Enrollment {
  id: number
  studentId: number
  courseId: number
  groupId: number
  enrollmentDate: string
  status: string
  paidFeesMad: number
  remainingFeesMad: number
  installmentPlan: string | null
}

interface Course {
  id: number
  title: string
  description: string
  category: string
  level: string
  status: string
  trainerId: number
}

interface Group {
  id: number
  name: string
  description: string
  courseId: number
  trainerId: number
  startDate: string
  endDate: string
  status: string
  capacity: number
  currentStudents: number
}

interface Attendance {
  id: number
  studentId: number
  groupId: number
  sessionDate: string
  status: string
  notes: string | null
}

interface Payment {
  id: number
  studentId: number
  amountMad: number
  paymentMethod: string
  paymentDate: string
  dueDate: string
  status: string
  description: string | null
}

interface Conference {
  id: number
  title: string
  meetingId: string
  scheduledDate: string
  durationMinutes: number
  status: 'SCHEDULED' | 'LIVE' | 'ENDED' | 'CANCELLED' | 'POSTPONED'
  groupId: number | null
  bbbAttendeeUrl: string | null
  bbbModeratorUrl: string | null
}

// Map backend RUNNING status to frontend LIVE
const mapConferenceStatus = (status: string): 'LIVE' | 'SCHEDULED' | 'ENDED' | 'CANCELLED' | 'POSTPONED' => {
  if (status === 'LIVE' || status === 'RUNNING') return 'LIVE'
  return status as 'LIVE' | 'SCHEDULED' | 'ENDED' | 'CANCELLED' | 'POSTPONED'
}

interface StudentWithDetails extends Student {
  enrollments: Enrollment[]
  courses: Course[]
  groups: Group[]
  attendances: Attendance[]
  payments: Payment[]
  conferences: Conference[]
}

export const StudentDashboard: React.FC = () => {
  const { userEmail, token, userRole, displayName } = useAuth()
  const editor = isEditorRole(userRole)
  const [student, setStudent] = useState<StudentWithDetails | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedCourseId, setSelectedCourseId] = useState<number | null>(null)
  const [selectedCourseTitle, setSelectedCourseTitle] = useState<string>('')
  const [editingCourse, setEditingCourse] = useState(false)
  // Track trainer's course IDs for direct edit navigation
  const [trainerCourseIds, setTrainerCourseIds] = useState<number[]>([])

  useEffect(() => {
    const loadStudentData = async () => {
      if (!userEmail || !token) return

      const authHeaders = {
        'Authorization': `Bearer ${token}`
      }

      // For editors (teachers/trainers), skip student-specific data loading
      // They will see the CoursePortal via the editor flow
      // Set loading to false so the CoursePortal will be shown
      if (editor) {
        // For trainers, fetch their course IDs for direct edit navigation
        if (userRole === 'TRAINER' && userEmail && token) {
          try {
            const trainerRes = await fetch(`/api/trainers/by-email?email=${encodeURIComponent(userEmail)}`, {
              headers: { 'Authorization': `Bearer ${token}` }
            })
            if (trainerRes.ok) {
              const trainer = await trainerRes.json()
              const trainerId = trainer.id
              const coursesRes = await fetch('/api/courses', { headers: { 'Authorization': `Bearer ${token}` } })
              if (coursesRes.ok) {
                const allCourses: CourseAPI[] = await coursesRes.json()
                const myCourseIds = allCourses.filter(c => c.trainerId === trainerId).map(c => c.id)
                setTrainerCourseIds(myCourseIds)
              }
            }
          } catch (err) {
            console.error('Failed to load trainer courses:', err)
          }
        }
        setLoading(false)
        return
      }

      try {
        // Fetch student info first to get student id
        const studentRes = await fetch(`/api/students/by-email?email=${encodeURIComponent(userEmail)}`, {
          headers: authHeaders
        })

        if (!studentRes.ok) {
          setError('Student not found')
          setLoading(false)
          return
        }

        const studentAPI: StudentAPI = await studentRes.json()
        const studentId = studentAPI.id

        // Fetch all required data in parallel
        const [
          enrollmentsRes,
          paymentsRes,
          attendancesRes,
          conferencesRes
        ] = await Promise.allSettled([
          fetch(`/api/enrollments/student/${studentId}`, { headers: authHeaders }),
          fetch(`/api/payments/student/${studentId}`, { headers: authHeaders }),
          fetch(`/api/attendance/student/${studentId}`, { headers: authHeaders }),
          fetch('/api/conferences', { headers: authHeaders })
        ])

        // Fetch courses and groups
        const coursesRes = await fetch('/api/courses', { headers: authHeaders })
        const groupsRes = await fetch('/api/groups', { headers: authHeaders })

        const apiEnrollments: EnrollmentAPI[] = enrollmentsRes.status === 'fulfilled' && enrollmentsRes.value?.ok
          ? await enrollmentsRes.value.json()
          : []

        const apiPayments: PaymentAPI[] = paymentsRes.status === 'fulfilled' && paymentsRes.value.ok
          ? await paymentsRes.value.json()
          : []

        const apiAttendances: AttendanceAPI[] = attendancesRes.status === 'fulfilled' && attendancesRes.value.ok
          ? await attendancesRes.value.json()
          : []

        const apiConferences: ConferenceAPI[] = conferencesRes.status === 'fulfilled' && conferencesRes.value.ok
          ? await conferencesRes.value.json()
          : []

        // Convert to UI types
        const enrollments: Enrollment[] = apiEnrollments.map(e => ({
          id: e.id,
          studentId: e.studentId,
          courseId: e.courseId,
          groupId: e.groupId,
          enrollmentDate: e.enrollmentDate,
          status: e.status,
          paidFeesMad: e.paidFeesMad,
          remainingFeesMad: e.remainingFeesMad,
          installmentPlan: e.installmentPlan
        }))

        const payments: Payment[] = apiPayments.map(p => ({
          id: p.id,
          studentId: p.studentId,
          amountMad: p.amountMad,
          paymentMethod: p.paymentMethod,
          paymentDate: p.paymentDate,
          dueDate: p.dueDate,
          status: p.status,
          description: p.description
        }))

        const attendances: Attendance[] = apiAttendances.map(a => ({
          id: a.id,
          studentId: a.studentId,
          groupId: a.groupId,
          sessionDate: a.sessionDate,
          status: a.status,
          notes: a.notes
        }))

        // Get group IDs from enrollments (needed for conference filtering)
        const groupIds = enrollments.map(e => e.groupId).filter(Boolean) as number[]

        const conferences: Conference[] = apiConferences
          .filter(c => c.groupId === null || c.groupId === undefined || groupIds.includes(c.groupId))
          .map(c => ({
            id: c.id,
            title: c.title,
            meetingId: c.meetingId,
            scheduledDate: c.scheduledDate,
            durationMinutes: c.durationMinutes,
            status: mapConferenceStatus(c.status),
            groupId: c.groupId,
            bbbAttendeeUrl: c.bbbAttendeeUrl,
            bbbModeratorUrl: c.bbbModeratorUrl
          }))

        // Get courses that the student is enrolled in
        let courses: Course[] = []
        let groups: Group[] = []

        if (coursesRes.ok) {
          const allCourses: CourseAPI[] = await coursesRes.json()
          const courseIds = enrollments.map(e => e.courseId)
          courses = allCourses
            .filter(c => courseIds.includes(c.id))
            .map(c => ({
              id: c.id,
              title: c.title,
              description: c.description,
              category: c.category,
              level: c.level,
              status: c.status,
              trainerId: c.trainerId
            }))

          // Get groups that the student's enrollments belong to
          if (groupsRes.ok) {
            const allGroups: GroupAPI[] = await groupsRes.json()
            groups = allGroups
              .filter(g => groupIds.includes(g.id))
              .map(g => ({
                id: g.id,
                name: g.name,
                description: g.description,
                courseId: g.courseId,
                trainerId: g.trainerId,
                startDate: g.startDate,
                endDate: g.endDate,
                status: g.status,
                capacity: g.capacity,
                currentStudents: g.currentStudents
              }))
          }
        }

        const uiStudent: StudentWithDetails = {
          id: studentAPI.id,
          firstName: studentAPI.firstName,
          lastName: studentAPI.lastName,
          email: studentAPI.email,
          phone: studentAPI.phone,
          level: studentAPI.level,
          status: studentAPI.status,
          enrollments,
          courses,
          groups,
          attendances,
          payments,
          conferences
        }

        setStudent(uiStudent)
        setError(null)
      } catch (err) {
        setError('Failed to load student data')
      } finally {
        setLoading(false)
      }
    }

    loadStudentData()
  }, [userEmail, token])

  const joinConference = async (conferenceId: number) => {
    if (!token) return
    try {
      const role = 'attendee'
      // Send displayName if available - backend uses authenticated username as fallback
      const displayNameParam = displayName ? `&displayName=${encodeURIComponent(displayName)}` : ''
      const response = await fetch(`/api/conferences/${conferenceId}/join-url?role=${role}${displayNameParam}`, {
        headers: {
          'Authorization': 'Bearer ' + token
        }
      })
      if (response.ok) {
        const data = await response.json()
        // Handle both absolute URLs (for real BBB) and relative URLs (for mock meetings)
        if (data.joinUrl) {
          if (data.joinUrl.startsWith('/')) {
            // Relative URL - navigate within the app
            window.location.href = data.joinUrl
          } else {
            // Absolute URL - open in new tab (for real BBB meetings)
            window.open(data.joinUrl, '_blank')
          }
        }
      }
    } catch (err) {
      console.error('Failed to join conference:', err)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto" />
          <p className="mt-4 text-secondary">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  if (editor) {
    // For trainers, if editing a course, show CourseSectionManager
    if (selectedCourseId && editingCourse) {
      return <CourseSectionManager courseId={selectedCourseId} courseTitle={selectedCourseTitle} onBack={() => { setSelectedCourseId(null); setSelectedCourseTitle(''); setEditingCourse(false) }} />
    }
    // For editors (including trainers), show the CoursePortal
    return (
      <CoursePortal
        isEditor={editor}
        onEditCourse={(courseId, title) => {
          setSelectedCourseId(courseId)
          setSelectedCourseTitle(title || '')
          setEditingCourse(true)
        }}
        trainerCourseIds={trainerCourseIds}
      />
    )
  }

  // For students, handle error or missing data
  if (error || !student) {
    return (
      <div className="p-6">
        <p className="text-error">{error || 'Student not found'}</p>
      </div>
    )
  }

  const liveConferences = student.conferences.filter(c => c.status === 'LIVE')
  const upcomingConferences = student.conferences.filter(c => c.status === 'SCHEDULED' || c.status === 'POSTPONED')
  const pastConferences = student.conferences.filter(c => c.status === 'ENDED' || c.status === 'CANCELLED')

  const totalPaid = student.payments.reduce((sum, p) => sum + (p.status === 'PAID' ? p.amountMad : 0), 0)
  const totalOwed = student.payments.reduce((sum, p) => sum + p.amountMad, 0)
  const attendanceRate = student.attendances.length > 0
    ? (student.attendances.filter(a => a.status === 'PRESENT').length / student.attendances.length) * 100
    : 0

  // For students, show student dashboard
  // For editors, CoursePortal handles the course selection flow
  if (!editor) {
    return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">
          Welcome, {student.firstName}
        </h1>
        <p className="text-secondary">Student Dashboard</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <GraduationCap className="w-5 h-5 text-accent" />
              <div>
                <p className="text-xs text-secondary">Enrollments</p>
                <p className="text-lg font-semibold text-foreground">{student.enrollments.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-accent" />
              <div>
                <p className="text-xs text-secondary">Attendance Rate</p>
                <p className="text-lg font-semibold text-foreground">{attendanceRate.toFixed(1)}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <CreditCard className="w-5 h-5 text-accent" />
              <div>
                <p className="text-xs text-secondary">Paid</p>
                <p className="text-lg font-semibold text-foreground">{totalPaid} MAD</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <User className="w-5 h-5 text-accent" />
              <div>
                <p className="text-xs text-secondary">Level</p>
                <p className="text-lg font-semibold text-foreground">{student.level}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Courses - show student's enrolled courses */}
      <StudentCourseGrid
        courses={student.courses}
        enrollments={student.enrollments}
        isEditor={false}
        onSelectCourse={(id, title = '') => {
          setSelectedCourseId(id)
          setSelectedCourseTitle(title || '')
          setEditingCourse(false)
        }}
      />

      {/* My Groups */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>My Groups</CardTitle>
            <CardDescription>Upcoming sessions</CardDescription>
          </CardHeader>
          <CardContent>
            {student.groups.length === 0 ? (
              <p className="text-secondary text-sm">No groups assigned</p>
            ) : (
              <div className="space-y-3">
                {student.groups.map(group => {
                  const course = student.courses.find(c => c.id === group.courseId)
                  return (
                    <div key={group.id} className="p-3 border border-border rounded-lg">
                      <h3 className="font-medium text-foreground">{group.name}</h3>
                      <p className="text-xs text-secondary">{course?.title || 'Course'}</p>
                      <p className="text-xs text-secondary">
                        {new Date(group.startDate).toLocaleDateString()} - {new Date(group.endDate).toLocaleDateString()}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <StatusBadge status={group.status} type="group" />
                        <span className="text-xs text-secondary">
                          {group.currentStudents}/{group.capacity} students
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </CardContent>
        </Card>

      </div>

      {/* Live & Upcoming Conferences */}
      <Card>
        <CardHeader>
          <CardTitle>Live & Upcoming Conferences</CardTitle>
          <CardDescription>Join active or scheduled sessions</CardDescription>
        </CardHeader>
        <CardContent>
          {(liveConferences.length === 0 && upcomingConferences.length === 0) ? (
            <p className="text-secondary text-sm">No live or upcoming conferences</p>
          ) : (
            <div className="space-y-3">
              {liveConferences.map(conf => (
                <div key={conf.id} className="p-4 border border-border rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-foreground">{conf.title}</h3>
                      <p className="text-xs text-secondary">Now Live</p>
                      <p className="text-xs text-secondary">Meeting ID: {conf.meetingId}</p>
                    </div>
                    <StatusBadge status={conf.status} type="conference" />
                  </div>
                  <Button
                    onClick={() => joinConference(conf.id)}
                    className="mt-3 w-full"
                  >
                    Join Conference
                  </Button>
                </div>
              ))}
              {upcomingConferences.map(conf => (
                <div key={conf.id} className="p-4 border border-border rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-foreground">{conf.title}</h3>
                      <p className="text-xs text-secondary">
                        {new Date(conf.scheduledDate).toLocaleString()}
                      </p>
                      <p className="text-xs text-secondary">Meeting ID: {conf.meetingId}</p>
                    </div>
                    <StatusBadge status={conf.status} type="conference" />
                  </div>
                  <Button
                    onClick={() => joinConference(conf.id)}
                    className="mt-3 w-full"
                  >
                    Join Conference
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Past Conferences */}
      <Card>
        <CardHeader>
          <CardTitle>Past Conferences</CardTitle>
          <CardDescription>Recorded sessions and completed meetings</CardDescription>
        </CardHeader>
        <CardContent>
          {pastConferences.length === 0 ? (
            <p className="text-secondary text-sm">No past conferences</p>
          ) : (
            <div className="space-y-3">
              {pastConferences.map(conf => (
                <div key={conf.id} className="p-4 border border-border rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-foreground">{conf.title}</h3>
                      <p className="text-xs text-secondary">
                        {new Date(conf.scheduledDate).toLocaleString()}
                      </p>
                      <p className="text-xs text-secondary">Meeting ID: {conf.meetingId}</p>
                    </div>
                    <StatusBadge status={conf.status} type="conference" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* My Attendance */}
      <Card>
        <CardHeader>
          <CardTitle>Attendance Summary</CardTitle>
          <CardDescription>Your session attendance records</CardDescription>
        </CardHeader>
        <CardContent>
          {student.attendances.length === 0 ? (
            <p className="text-secondary text-sm">No attendance records</p>
          ) : (
            <div className="space-y-2">
              {student.attendances.slice(0, 10).map(att => (
                <div key={att.id} className="flex items-center justify-between p-2 border border-border rounded-lg">
                  <span className="text-sm">{new Date(att.sessionDate).toLocaleDateString()}</span>
                  <StatusBadge status={att.status} type="attendance" />
                </div>
              ))}
              {student.attendances.length > 10 && (
                <p className="text-xs text-secondary">Showing 10 of {student.attendances.length} records</p>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* My Payments */}
      <Card>
        <CardHeader>
          <CardTitle>Payment Summary</CardTitle>
          <CardDescription>Your payment history</CardDescription>
        </CardHeader>
        <CardContent>
          {student.payments.length === 0 ? (
            <p className="text-secondary text-sm">No payment records</p>
          ) : (
            <div className="space-y-2">
              {student.payments.map(payment => (
                <div key={payment.id} className="flex items-center justify-between p-2 border border-border rounded-lg">
                  <div>
                    <p className="text-sm font-medium">{payment.description || 'Payment'}</p>
                    <p className="text-xs text-secondary">
                      {new Date(payment.paymentDate).toLocaleDateString()} - {payment.paymentMethod}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{payment.amountMad} MAD</p>
                    <StatusBadge status={payment.status} type="payment" />
                  </div>
                </div>
              ))}
            </div>
          )}
          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex justify-between">
              <span className="text-secondary">Total Paid</span>
              <span className="font-medium">{totalPaid} MAD</span>
            </div>
            <div className="flex justify-between">
              <span className="text-secondary">Remaining</span>
              <span className="font-medium">{totalOwed - totalPaid} MAD</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )}

  // For editors (trainers): redirect to CoursePortal
  return (
    <CoursePortal
      isEditor={editor}
      onEditCourse={(courseId, title) => {
        setSelectedCourseId(courseId)
        setSelectedCourseTitle(title || '')
        setEditingCourse(true)
      }}
      trainerCourseIds={trainerCourseIds}
    />
  )
}