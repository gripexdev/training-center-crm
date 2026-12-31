import { BrowserRouter as Router, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom'
import { useState } from 'react'
import { LayoutDashboard, Users, BookOpen, UserCheck, CreditCard, Calendar, BarChart3, CheckSquare, Bell, ChevronLeft, ChevronRight, Search, UserPlus, Video, GraduationCap } from 'lucide-react'
import { Dashboard } from './components/Dashboard'
import { useAuth } from './components/AuthContext'
import { StudentTable } from './components/StudentTable'
import { CourseTable } from './components/CourseTable'
import { AttendanceTable } from './components/AttendanceTable'
import { TrainerTable } from './components/TrainerTable'
import { GroupsTable } from './components/GroupsTable'
import { LeadTable } from './components/LeadTable'
import { NotificationTable } from './components/NotificationTable'
import { PaymentTable } from './components/PaymentTable'
import { ReportsTable } from './components/ReportsTable'
import { TaskTable } from './components/TaskTable'
import { EnrollmentTable } from './components/EnrollmentTable'
import { ConferenceTable } from './components/ConferenceTable'
import { LoginPage } from './components/LoginPage'
import { ProtectedRoute } from './components/ProtectedRoute'
import { AuthProvider } from './components/AuthContext'
import { StudentDashboard } from './components/StudentDashboard'
import './index.css'

const SidebarItem = ({ to, icon: Icon, label, collapsed }: { to: string; icon: any; label: string; collapsed: boolean }) => {
  const location = useLocation()
  const active = location.pathname === to
  return (
    <Link to={to} className={`flex items-center gap-3 px-3 py-2 rounded-xl transition-all apple-press ${active ? 'bg-accent/90 text-foreground font-semibold shadow-sm' : 'text-secondary hover:bg-white/50 hover:text-primary'}`}>
      <Icon className="w-5 h-5" />
      {!collapsed && <span className="text-sm">{label}</span>}
    </Link>
  )
}

function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const { userRole, logout } = useAuth()

  return (
    <div className="min-h-screen bg-background text-foreground font-system">
      <aside className={`fixed top-0 left-0 h-screen bg-material-strong backdrop-blur-md border-r border-material-border transition-all duration-300 shadow-material ${collapsed ? 'w-20' : 'w-64'}`}>
        <div className="flex items-center justify-between p-4 h-16 border-b border-material-border">
          {!collapsed && <span className="text-headline font-semibold tracking-tight">Training CRM</span>}
          <button onClick={() => setCollapsed(!collapsed)} className="p-2 rounded-xl hover:bg-white/40 apple-press transition-colors">
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>
        <nav className="p-3 space-y-0.5">
          <SidebarItem to="/" icon={LayoutDashboard} label="Dashboard" collapsed={collapsed} />
          <SidebarItem to="/students" icon={Users} label="Students" collapsed={collapsed} />
          <SidebarItem to="/leads" icon={UserPlus} label="Leads" collapsed={collapsed} />
          <SidebarItem to="/courses" icon={BookOpen} label="Courses" collapsed={collapsed} />
          <SidebarItem to="/attendance" icon={UserCheck} label="Attendance" collapsed={collapsed} />
          <SidebarItem to="/payments" icon={CreditCard} label="Payments" collapsed={collapsed} />
          <SidebarItem to="/groups" icon={Calendar} label="Scheduling" collapsed={collapsed} />
          <SidebarItem to="/reports" icon={BarChart3} label="Reports" collapsed={collapsed} />
          <SidebarItem to="/tasks" icon={CheckSquare} label="Tasks" collapsed={collapsed} />
          <SidebarItem to="/conferences" icon={Video} label="Conferences" collapsed={collapsed} />
          <SidebarItem to="/trainers" icon={Users} label="Trainers" collapsed={collapsed} />
          <SidebarItem to="/notifications" icon={Bell} label="Notifications" collapsed={collapsed} />
          <SidebarItem to="/enrollments" icon={GraduationCap} label="Enrollments" collapsed={collapsed} />
        </nav>
      </aside>
      <header className={`fixed top-0 left-0 right-0 h-16 bg-material-strong backdrop-blur-md border-b border-material-border transition-all duration-300 z-10 shadow-sm ${collapsed ? 'ml-20' : 'ml-64'}`}>
        <div className="flex items-center justify-between px-6 h-full">
          <div className="relative w-96">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-secondary" />
            <input type="text" placeholder="Search students, leads..." className="w-full pl-10 pr-4 py-2 rounded-xl border border-border bg-white/60 text-sm outline-none focus:border-accent transition-colors" />
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 rounded-xl hover:bg-white/40 apple-press transition-colors">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full border border-white" />
            </button>
            <div className="flex items-center gap-2">
              <span data-role-badge={userRole} className="text-xs font-semibold px-3 py-1 bg-accent/20 rounded-full text-foreground">{userRole}</span>
              <button onClick={() => logout()} className="text-xs text-secondary hover:text-error font-medium px-2 py-1 apple-press">Logout</button>
            </div>
          </div>
        </div>
      </header>
      <main className={`pt-24 px-8 pb-12 transition-all duration-300 ${collapsed ? 'ml-20' : 'ml-64'}`}>
        <Routes>
          <Route index element={<Dashboard />} />
          <Route path="students" element={<StudentTable />} />
          <Route path="leads" element={<LeadTable />} />
          <Route path="courses" element={<CourseTable />} />
          <Route path="attendance" element={<AttendanceTable />} />
          <Route path="payments" element={<PaymentTable />} />
          <Route path="groups" element={<GroupsTable />} />
          <Route path="reports" element={<ReportsTable />} />
          <Route path="tasks" element={<TaskTable />} />
          <Route path="conferences" element={<ConferenceTable />} />
          <Route path="trainers" element={<TrainerTable />} />
          <Route path="notifications" element={<NotificationTable />} />
          <Route path="enrollments" element={<EnrollmentTable />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}

function StudentLayout() {
  const { userRole, logout } = useAuth()
  const isTrainer = userRole === 'TRAINER' || userRole === 'TRAINEE'

  return (
    <div className="min-h-screen bg-background text-foreground font-system">
      <header className="fixed top-0 left-0 right-0 h-16 bg-material-strong backdrop-blur-md border-b border-material-border z-10 shadow-sm">
        <div className="flex items-center justify-between px-6 h-full max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <GraduationCap className="w-6 h-6 text-foreground" />
            <span className="text-headline font-semibold tracking-tight">My Learning Portal</span>
          </div>
          <div className="flex items-center gap-4">
            <span data-role-badge={userRole} className="text-xs font-semibold px-3 py-1 bg-accent/20 rounded-full text-foreground">{userRole}</span>
            <button onClick={() => logout()} className="text-xs text-secondary hover:text-error font-medium px-2 py-1 apple-press">Logout</button>
          </div>
        </div>
      </header>
      {isTrainer && (
        <nav className="fixed top-16 left-0 right-0 h-12 bg-material-strong backdrop-blur-md border-b border-material-border z-10">
          <div className="max-w-7xl mx-auto px-6 flex gap-2">
            <Link to="." className="px-4 py-2 text-sm font-medium text-secondary hover:text-primary hover:bg-white/50 rounded-xl apple-press transition-colors">
              Dashboard
            </Link>
            <Link to="conferences" className="px-4 py-2 text-sm font-medium text-secondary hover:text-primary hover:bg-white/50 rounded-xl apple-press transition-colors">
              Conferences
            </Link>
          </div>
        </nav>
      )}
      <main className={`pt-36 px-6 pb-12 max-w-7xl mx-auto ${isTrainer ? 'ml-0' : 'ml-0'}`}>
        <Routes>
          <Route index element={<StudentDashboard />} />
          {isTrainer && <Route path="conferences" element={<ConferenceTable />} />}
          <Route path="*" element={<Navigate to=".." replace />} />
        </Routes>
      </main>
    </div>
  )
}

export function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/*" element={
            <ProtectedRoute>
              <RoleRouter />
            </ProtectedRoute>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

function RoleRouter() {
  const { userRole } = useAuth()
  // ADMIN and TRAINER go to AdminLayout for full management capabilities
  if (userRole === 'ADMIN' || userRole === 'TRAINER') {
    return <AdminLayout />
  }
  // STUDENT, TRAINEE go to StudentLayout
  return <StudentLayout />
}

export default App
