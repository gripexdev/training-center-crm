import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { Dashboard } from './components/Dashboard'
import { StudentTable } from './components/StudentTable'
import { LeadTable } from './components/LeadTable'
import { CourseTable } from './components/CourseTable'
import { GroupsTable } from './components/GroupsTable'
import { TrainerTable } from './components/TrainerTable'
import { PaymentTable } from './components/PaymentTable'
import { EnrollmentTable } from './components/EnrollmentTable'
import { AttendanceTable } from './components/AttendanceTable'
import { TaskTable } from './components/TaskTable'
import { NotificationTable } from './components/NotificationTable'
import './App.css'

export function App() {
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
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Sidebar - Navigation */}
            <aside className="lg:col-span-1 space-y-4">
              <div>
                <h2 className="text-sm font-medium text-secondary uppercase tracking-wider mb-2">Modules</h2>
                <nav>
                  <ul className="space-y-2">
                    <li>
                      <Link to="/" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-secondary hover:bg-border/50 transition-colors w-full">
                        Dashboard
                      </Link>
                    </li>
                    <li>
                      <Link to="/students" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-secondary hover:bg-border/50 transition-colors w-full">
                        Students
                      </Link>
                    </li>
                    <li>
                      <Link to="/leads" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-secondary hover:bg-border/50 transition-colors w-full">
                        Leads & Admissions
                      </Link>
                    </li>
                    <li>
                      <Link to="/courses" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-secondary hover:bg-border/50 transition-colors w-full">
                        Courses
                      </Link>
                    </li>
                    <li>
                      <Link to="/groups" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-secondary hover:bg-border/50 transition-colors w-full">
                        Groups
                      </Link>
                    </li>
                    <li>
                      <Link to="/trainers" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-secondary hover:bg-border/50 transition-colors w-full">
                        Trainers
                      </Link>
                    </li>
                    <li>
                      <Link to="/payments" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-secondary hover:bg-border/50 transition-colors w-full">
                        Payments
                      </Link>
                    </li>
                    <li>
                      <Link to="/enrollments" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-secondary hover:bg-border/50 transition-colors w-full">
                        Enrollments
                      </Link>
                    </li>
                    <li>
                      <Link to="/attendance" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-secondary hover:bg-border/50 transition-colors w-full">
                        Attendance
                      </Link>
                    </li>
                    <li>
                      <Link to="/tasks" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-secondary hover:bg-border/50 transition-colors w-full">
                        Tasks
                      </Link>
                    </li>
                    <li>
                      <Link to="/notifications" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-secondary hover:bg-border/50 transition-colors w-full">
                        Notifications
                      </Link>
                    </li>
                  </ul>
                </nav>
              </div>
            </aside>

            {/* Main Content */}
            <div className="lg:col-span-3 space-y-6">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/students" element={<StudentTable />} />
                <Route path="/leads" element={<LeadTable />} />
                <Route path="/courses" element={<CourseTable />} />
                <Route path="/groups" element={<GroupsTable />} />
                <Route path="/trainers" element={<TrainerTable />} />
                <Route path="/payments" element={<PaymentTable />} />
                <Route path="/enrollments" element={<EnrollmentTable />} />
                <Route path="/attendance" element={<AttendanceTable />} />
                <Route path="/tasks" element={<TaskTable />} />
                <Route path="/notifications" element={<NotificationTable />} />
              </Routes>
            </div>
          </div>
        </main>

        <footer className="border-t border-border bg-muted/5 py-4 text-xs text-muted/70 mt-12">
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
    </Router>
  )
}

export default App
