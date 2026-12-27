import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom'
import { useState } from 'react'

// Wrapper component that renders a protected route with a specific role
const ProtectedRouteWrapper = ({
  path,
  role,
  children,
}: {
  path: string
  role?: 'ADMIN' | 'TRAINER' | 'TRAINEE' | 'MANAGER' | 'RECEPTIONIST' | 'ACCOUNTANT' | 'STUDENT' | 'LEAD'
  children: React.ReactNode
}) => (
  <Route
    path={path}
    element={
      <ProtectedRoute role={role}>{children}</ProtectedRoute>
    }
  />
)
import { LayoutDashboard, Users, BookOpen, UserCheck, CreditCard, Calendar, BarChart3, CheckSquare, Bell, ChevronLeft, ChevronRight, Search, Settings, UserPlus } from 'lucide-react'
import { Dashboard } from './components/Dashboard'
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
import { LoginPage } from './components/LoginPage'
import { ProtectedRoute } from './components/ProtectedRoute'
import { AuthProvider } from './components/AuthContext'
import './index.css'

const SidebarItem = ({ to, icon: Icon, label, collapsed }: { to: string; icon: any; label: string; collapsed: boolean }) => {
  const location = useLocation()
  const active = location.pathname === to
  return (
    <Link to={to} className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${active ? 'bg-accent text-black font-semibold' : 'text-secondary hover:bg-border/50 hover:text-primary'}`}>
      <Icon className="w-5 h-5" />
      {!collapsed && <span className="text-sm">{label}</span>}
    </Link>
  )
}

export function App() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-[#FAFAF8] text-[#111111] font-inter">
          {/* Sidebar */}
          <aside className={`fixed top-0 left-0 h-screen bg-white border-r border-border transition-all duration-300 ${collapsed ? 'w-20' : 'w-64'}`}>
            <div className="flex items-center justify-between p-4 h-16 border-b border-border">
              {!collapsed && <span className="text-lg font-bold">Training CRM</span>}
              <button onClick={() => setCollapsed(!collapsed)} className="p-2 rounded-md hover:bg-border/50">
                {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
              </button>
            </div>
            <nav className="p-4 space-y-1">
              <SidebarItem to="/" icon={LayoutDashboard} label="Dashboard" collapsed={collapsed} />
              <SidebarItem to="/students" icon={Users} label="Students" collapsed={collapsed} />
              <SidebarItem to="/leads" icon={UserPlus} label="Leads" collapsed={collapsed} />
              <SidebarItem to="/courses" icon={BookOpen} label="Courses" collapsed={collapsed} />
              <SidebarItem to="/attendance" icon={UserCheck} label="Attendance" collapsed={collapsed} />
              <SidebarItem to="/payments" icon={CreditCard} label="Payments" collapsed={collapsed} />
              <SidebarItem to="/groups" icon={Calendar} label="Scheduling" collapsed={collapsed} />
              <SidebarItem to="/reports" icon={BarChart3} label="Reports" collapsed={collapsed} />
              <SidebarItem to="/tasks" icon={CheckSquare} label="Tasks" collapsed={collapsed} />
            </nav>
          </aside>

          {/* Top Navbar */}
          <header className={`fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md border-b border-border transition-all duration-300 ${collapsed ? 'ml-20' : 'ml-64'}`}>
            <div className="flex items-center justify-between px-6 h-full">
              <div className="relative w-96">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-secondary" />
                <input type="text" placeholder="Search students, leads..." className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-[#FAFAF8] text-sm outline-none focus:border-accent transition-colors" />
              </div>
              <div className="flex items-center gap-4">
                <button className="relative p-2 rounded-full hover:bg-border/50">
                  <Bell size={20} />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full border border-white" />
                </button>
                <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border text-sm font-medium hover:bg-border/50">
                  <Settings size={16} />
                  {!collapsed && <span>Settings</span>}
                </button>
              </div>
            </div>
          </header>

          {/* Content */}
          <main className={`pt-20 px-8 transition-all duration-300 ${collapsed ? 'ml-20' : 'ml-64'}`}>
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <ProtectedRouteWrapper path="/" role="ADMIN"><Dashboard /></ProtectedRouteWrapper>
              <ProtectedRouteWrapper path="/students" role="STUDENT"><StudentTable /></ProtectedRouteWrapper>
              <ProtectedRouteWrapper path="/leads" role="LEAD"><LeadTable /></ProtectedRouteWrapper>
              <ProtectedRouteWrapper path="/courses" role="TRAINER"><CourseTable /></ProtectedRouteWrapper>
              <ProtectedRouteWrapper path="/attendance" role="TRAINEE"><AttendanceTable /></ProtectedRouteWrapper>
              <ProtectedRouteWrapper path="/payments" role="ACCOUNTANT"><PaymentTable /></ProtectedRouteWrapper>
              <ProtectedRouteWrapper path="/groups" role="MANAGER"><GroupsTable /></ProtectedRouteWrapper>
              <ProtectedRouteWrapper path="/reports" role="MANAGER"><ReportsTable /></ProtectedRouteWrapper>
              <ProtectedRouteWrapper path="/tasks" role="ADMIN"><TaskTable /></ProtectedRouteWrapper>
              <ProtectedRouteWrapper path="/notifications" role="ADMIN"><NotificationTable /></ProtectedRouteWrapper>
              <ProtectedRouteWrapper path="/trainers" role="ADMIN"><TrainerTable /></ProtectedRouteWrapper>
              <ProtectedRouteWrapper path="/enrollments" role="TRAINER"><EnrollmentTable /></ProtectedRouteWrapper>
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  )
}
export default App
