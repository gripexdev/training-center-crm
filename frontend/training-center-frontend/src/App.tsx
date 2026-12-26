import './App.css'

function App() {
  return (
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
          <!-- Sidebar -->
          <aside className="lg:col-span-1 space-y-4">
            <div>
              <h2 className="text-sm font-medium text-secondary uppercase tracking-wider mb-2">Modules</h2>
              <nav>
                <ul className="space-y-2">
                  <li>
                    <button className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-secondary hover:bg-border/50 transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path className="stroke-2" strokeLinecap="round" strokeLinejoin="round" d="M3 4h13M3 8h9m-9 4h6m-3 4h3m-6-8h6m5 4h3m-3 4h6M9 16H5m4 0h3m-6-4h6m5 4h3m-3 4h6" />
                      </svg>
                      Dashboard
                    </button>
                  </li>
                  <li>
                    <button className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-secondary hover:bg-border/50 transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path className="stroke-2" strokeLinecap="round" strokeLinejoin="round" d="M3 4h13M3 8h9m-9 4h6m-3 4h3m-6-8h6m5 4h3m-3 4h6" />
                      </svg>
                      Students
                    </button>
                  </li>
                  <li>
                    <button className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-secondary hover:bg-border/50 transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path className="stroke-2" strokeLinecap="round" strokeLinejoin="round" d="M3 4h13M3 8h9m-9 4h6m-3 4h3m-6-8h6m5 4h3m-3 4h6" />
                      </svg>
                      Leads & Admissions
                    </button>
                  </li>
                  <li>
                    <button className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-secondary hover:bg-border/50 transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path className="stroke-2" strokeLinecap="round" strokeLinejoin="round" d="M3 4h13M3 8h9m-9 4h6m-3 4h3m-6-8h6m5 4h3m-3 4h6" />
                      </svg>
                      Courses
                    </button>
                  </li>
                  <li>
                    <button className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-secondary hover:bg-border/50 transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path className="stroke-2" strokeLinecap="round" strokeLinejoin="round" d="M3 4h13M3 8h9m-9 4h6m-3 4h3m-6-8h6m5 4h3m-3 4h6" />
                      </svg>
                      Groups
                    </button>
                  </li>
                  <li>
                    <button className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-secondary hover:bg-border/50 transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path className="stroke-2" strokeLinecap="round" strokeLinejoin="round" d="M3 4h13M3 8h9m-9 4h6m-3 4h3m-6-8h6m5 4h3m-3 4h6" />
                      </svg>
                      Trainers
                    </button>
                  </li>
                  <li>
                    <button className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-secondary hover:bg-border/50 transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path className="stroke-2" strokeLinecap="round" strokeLinejoin="round" d="M3 4h13M3 8h9m-9 4h6m-3 4h3m-6-8h6m5 4h3m-3 4h6" />
                      </svg>
                      Attendance
                    </button>
                  </li>
                  <li>
                    <button className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-secondary hover:bg-border/50 transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path className="stroke-2" strokeLinecap="round" strokeLinejoin="round" d="M3 4h13M3 8h9m-9 4h6m-3 4h3m-6-8h6m5 4h3m-3 4h6" />
                      </svg>
                      Payments
                    </button>
                  </li>
                  <li>
                    <button className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-secondary hover:bg-border/50 transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path className="stroke-2" strokeLinecap="round" strokeLinejoin="round" d="M3 4h13M3 8h9m-9 4h6m-3 4h3m-6-8h6m5 4h3m-3 4h6" />
                      </svg>
                      Tasks
                    </button>
                  </li>
                  <li>
                    <button className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-secondary hover:bg-border/50 transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path className="stroke-2" strokeLinecap="round" strokeLinejoin="round" d="M3 4h13M3 8h9m-9 4h6m-3 4h3m-6-8h6m5 4h3m-3 4h6" />
                      </svg>
                      Notifications
                    </button>
                  </li>
                  <li>
                    <button className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-secondary hover:bg-border/50 transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path className="stroke-2" strokeLinecap="round" strokeLinejoin="round" d="M3 4h13M3 8h9m-9 4h6m-3 4h3m-6-8h6m5 4h3m-3 4h6" />
                      </svg>
                      Reports
                    </button>
                  </li>
                </ul>
              </nav>
            </div>
          </aside>

          <!-- Main Content -->
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-lg bg-card border border-border p-6 shadow-sm">
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <h2 className="text-lg font-bold text-primary">Welcome to Training Center CRM</h2>
                  <p className="text-secondary">Manage your training center operations efficiently with our comprehensive platform.</p>
                </div>
                <div className="flex gap-2">
                  <button className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white">
                    Get Started
                  </button>
                </div>
              </div>
            </div>

            <!-- Dashboard cards or module content will render here -->
            <div id="dashboard-root"></div>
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
  )
}

export default App