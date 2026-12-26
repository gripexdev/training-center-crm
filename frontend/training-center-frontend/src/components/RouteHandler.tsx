import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { Dashboard } from './components/Dashboard'
import { StudentTable } from './components/StudentTable'
import { LeadTable } from './components/LeadTable'
import { CourseTable } from './components/CourseTable'
import { GroupTable } from './components/GroupTable'
import { TrainerTable } from './components/TrainerTable'
import { PaymentTable } from './components/PaymentTable'
import { EnrollmentTable } from './components/EnrollmentTable'
import { AttendanceTable } from './components/AttendanceTable'
import { TaskTable } from './components/TaskTable'
import { NotificationTable } from './components/NotificationTable'

// Mock data for tables
const mockStudents = [
  { id: '1', firstName: 'Ahmed', lastName: 'Benali', email: 'ahmed@training.ma', phone: '+212 6 12 34 56 78', city: 'Casablanca', level: 'Advanced', status: 'Active', registrationDate: '2024-01-15' },
  { id: '2', firstName: 'Fatima', lastName: 'Zahra', email: 'fatima@training.ma', phone: '+212 6 98 76 54 32', city: 'Rabat', level: 'Intermediate', status: 'Active', registrationDate: '2024-02-20' },
]

const mockLeads = [
  { id: '1', firstName: 'Mohammed', lastName: 'Said', email: 'mohammed@email.ma', phone: '+212 6 55 44 33 22', company: 'Tech Solutions', position: 'CEO', source: 'Website', status: 'New', assignedTo: 'Ahmed', followUpDate: '2024-01-20', expectedConversion: '2024-02-15', notes: 'Interested in advanced course' },
]

const mockCourses = [
  { id: '1', title: 'Advanced Web Development', description: 'Full-stack JavaScript course', category: 'Programming', level: 'Advanced', durationWeeks: 12, durationHours: 96, priceMad: 15000, capacity: 20, currentEnrollment: 15, status: 'Active', trainerId: '1' },
]

const mockGroups = [
  { id: '1', name: 'Morning Batch A', description: 'Advanced Web Development - Morning', courseId: '1', trainerId: '1', startDate: '2024-01-15', endDate: '2024-04-01', weeklySchedule: 'Mon-Fri 09:00-12:00', classroom: 'Room 1', capacity: 20, currentStudents: 15, status: 'Active' },
]

const mockTrainers = [
  { id: '1', firstName: 'Dr', lastName: 'Elami', email: 'dr@training.ma', phone: '+212 5 22 33 44 55', specialization: 'Web Development', bio: '10 years experience in full-stack development', hireDate: '2023-06-15', status: 'Active', workingSchedule: 'Mon-Fri 09:00-17:00', salaryMad: 35000 },
]

const mockPayments = [
  { id: '1', studentId: '1', leadId: null, relatedEntityType: 'student', relatedEntityId: '1', amountMad: 15000, paymentMethod: 'Bank Transfer', paymentDate: '2024-01-20', dueDate: '2024-01-20', description: 'Course fee - Advanced Web Development', receiptNumber: 'REC-2024-001', status: 'Completed', transactionId: 'TXN-001' },
]

const mockEnrollments = [
  { id: '1', studentId: '1', courseId: '1', groupId: '1', enrollmentDate: '2024-01-15', status: 'Active', paidFeesMad: 15000, remainingFeesMad: 0, installmentPlan: 'Full Payment' },
]

const mockAttendance = [
  { id: '1', studentId: '1', groupId: '1', sessionDate: '2024-01-15', status: 'Present', notes: 'Good participation' },
]

const mockTasks = [
  { id: '1', title: 'Follow up with new leads', description: 'Contact 10 new leads this week', assignedTo: 'Ahmed', status: 'Pending', dueDate: '2024-01-20', priority: 'High', createdAt: '2024-01-15' },
]

const mockNotifications = [
  { id: '1', userId: '1', type: 'info', title: 'New student enrollment', message: 'Ahmed Benali has been enrolled in the Advanced course', isRead: false, createdAt: '2024-01-15' },
]

const moduleData = {
  students: { component: StudentTable, data: mockStudents, title: 'Students' },
  leads: { component: LeadTable, data: mockLeads, title: 'Leads & Admissions' },
  courses: { component: CourseTable, data: mockCourses, title: 'Courses' },
  groups: { component: GroupTable, data: mockGroups, title: 'Groups' },
  trainers: { component: TrainerTable, data: mockTrainers, title: 'Trainers' },
  payments: { component: PaymentTable, data: mockPayments, title: 'Payments' },
  enrollments: { component: EnrollmentTable, data: mockEnrollments, title: 'Enrollments' },
  attendance: { component: AttendanceTable, data: mockAttendance, title: 'Attendance' },
  tasks: { component: TaskTable, data: mockTasks, title: 'Tasks' },
  notifications: { component: NotificationTable, data: mockNotifications, title: 'Notifications' },
}

export const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState('/')

  return (
    <Router>
      <div className="min-h-screen bg-background font-inter antialiased">
        <nav className="border-b border-border bg-background/95 backdrop-blur-sm shadow-sm">
          <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path className="stroke-2" strokeLinecap="round" strokeLinejoin="round" d="M12 6.253a5.966 5.966 0 013.708 2.146 2.25 2.25 0 012.08 1.418 2.25 2.25 0 01-.228 3.036 7.168 7.168 0 01-2.318 1.875 2.25 2.25 0 01-1.293-.565 2.25 2.25 0 01-2.971-1.351 2.25 2.25 0 01-.078-3.025 5.95 5.95 0 01-1.733-.827 2.25 2.25 0 01-.781-2.357 2.25 2.25 0 011.658-2.973 5.966 5.966 0 012.146-2.145m0 6.368a3.37 3.37 0 00-3.368 3.363H5.25a2.25 2.25 0 00-2.25 2.25v5.09a2.25 2.25 0 002.25 2.25h13.5a2.25 2.25 0 002.25-2.25V8.623a2.25 2.25 0 00-2.25-2.25h-5.587a2.25 2.25 0 00-2.25 2.25V5.623a2.25 2.25 0 00-2.25-2.25h-5.25a3.37 3.37 0 00-3.368 3.363" />
                </svg>
              </div>
              <h1 className="text-xl font-bold text-primary">Training Center CRM</h1>
            </div>
            <div className="flex items-center gap-4">
              <button className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:opacity-90 transition-opacity">
                New
              </button>
              <button className="rounded-md border border-border px-4 py-2 text-sm text-secondary hover:bg-border/50 transition-colors">
                Settings
              </button>
            </div>
          </div>
        </nav>

        <main className="max-w-7xl mx-auto p-4 md:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Sidebar - Navigation */}
            <aside className="lg:col-span-1 space-y-4">
              <div>
                <h2 className="text-sm font-medium text-secondary uppercase tracking-wider mb-2">Modules</h2>
                <nav>
                  <ul className="space-y-2">
                    <Link to="/"><li>
                      <button className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-secondary hover:bg-border/50 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path className="stroke-2" strokeLinecap="round" strokeLinejoin="round" d="M3 4h13M3 8h9m-9 4h6m-3 4h3m-6-8h6m5 4h3m-3 4h6M9 16H5m4 0h3m-6-4h6m5 4h3m-3 4h6" />
                        </svg>
                        Dashboard
                      </button>
                    </li></Link>
                    <Link to="/students"><li>
                      <button className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-secondary hover:bg-border/50 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path className="stroke-2" strokeLinecap="round" strokeLinejoin="round" d="M3 4h13M3 8h9m-9 4h6m-3 4h3m-6-8h6m5 4h3m-3 4h6" />
                        </svg>
                        Students
                      </button>
                    </li></Link>
                    <Link to="/leads"><li>
                      <button className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-secondary hover:bg-border/50 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path className="stroke-2" strokeLinecap="round" strokeLinejoin="round" d="M3 4h13M3 8h9m-9 4h6m-3 4h3m-6-8h6m5 4h3m-3 4h6" />
                        </svg>
                        Leads & Admissions
                      </button>
                    </li></Link>
                    <Link to="/courses"><li>
                      <button className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-secondary hover:bg-border/50 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path className="stroke-2" strokeLinecap="round" strokeLinejoin="round" d="M3 4h13M3 8h9m-9 4h6m-3 4h3m-6-8h6m5 4h3m-3 4h6" />
                        </svg>
                        Courses
                      </button>
                    </li></Link>
                    <Link to="/groups"><li>
                      <button className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-secondary hover:bg-border/50 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path className="stroke-2" strokeLinecap="round" strokeLinejoin="round" d="M3 4h13M3 8h9m-9 4h6m-3 4h3m-6-8h6m5 4h3m-3 4h6" />
                        </svg>
                        Groups
                      </button>
                    </li></Link>
                    <Link to="/trainers"><li>
                      <button className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-secondary hover:bg-border/50 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path className="stroke-2" strokeLinecap="round" strokeLinejoin="round" d="M3 4h13M3 8h9m-9 4h6m-3 4h3m-6-8h6m5 4h3m-3 4h6" />
                        </svg>
                        Trainers
                      </button>
                    </li></Link>
                    <Link to="/payments"><li>
                      <button className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-secondary hover:bg-border/50 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path className="stroke-2" strokeLinecap="round" strokeLinejoin="round" d="M3 4h13M3 8h9m-9 4h6m-3 4h3m-6-8h6m5 4h3m-3 4h6" />
                        </svg>
                        Payments
                      </button>
                    </li></Link>
                    <Link to="/tasks"><li>
                      <button className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-secondary hover:bg-border/50 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path className="stroke-2" strokeLinecap="round" strokeLinejoin="round" d="M3 4h13M3 8h9m-9 4h6m-3 4h3m-6-8h6m5 4h3m-3 4h6" />
                        </svg>
                        Tasks
                      </button>
                    </li></Link>
                    <Link to="/notifications"><li>
                      <button className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-secondary hover:bg-border/50 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path className="stroke-2" strokeLinecap="round" strokeLinejoin="round" d="M3 4h13M3 8h9m-9 4h6m-3 4h3m-6-8h6m5 4h3m-3 4h6" />
                        </svg>
                        Notifications
                      </button>
                    </li></Link>
                  </ul>
                </nav>
              </div>
            </aside>

            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              <div className="rounded-lg bg-card border border-border p-6 shadow-sm">
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-primary">Training Center CRM</h2>
                    <p className="text-secondary">Manage your training center operations efficiently.</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white">
                      Get Started
                    </button>
                  </div>
                </div>
              </div>

              <div id="module-root"></div>
            </div>
          </div>
        </main>

        <footer className="border-t border-border bg-muted/5 py-4 text-xs text-muted/70">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <span>Training Center CRM 2026</span>
              <div className="flex items-center gap-4">
                <button className="rounded-md border border-border px-3 py-2 text-xs text-secondary">Français</button>
                <button className="rounded-md border border-border px-3 py-2 text-xs text-secondary">العربية</button>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default App

// Route handling
const routes = {
  '/': 'dashboard',
  '/students': 'students',
  '/leads': 'leads',
  '/courses': 'courses',
  '/groups': 'groups',
  '/trainers': 'trainers',
  '/payments': 'payments',
  '/tasks': 'tasks',
  '/notifications': 'notifications',
}

function RouteHandler({ path }: { path: string }) {
  const moduleKey = Object.keys(routes).find((key) => {
    const routePath = key === '/' ? '' : key
    return path === routePath || path.startsWith(routePath)
  })

  if (!moduleKey || !moduleData[moduleKey]) {
    return <div>Module not found</div>
  }

  const { component: Component, data, title } = moduleData[moduleKey]

  return (
    <div>
      <h2 className="text-xl font-bold text-primary mb-4">{title}</h2>
      <Component data={data} />
    </div>
  )
}