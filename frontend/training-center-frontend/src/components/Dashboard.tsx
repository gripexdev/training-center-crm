import React from 'react'
import { Users, TrendingUp, DollarSign, UserPlus, Clock } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { StatusBadge } from './shared/StatusBadge'

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8 pb-12">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-system text-title text-foreground">Executive Overview</h1>
          <p className="text-xs text-secondary">Welcome back, Director. Here is what's happening at your Casablanca Center today.</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-accent/20 text-foreground">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse"></span>
            Academic Year 2026-2027
          </span>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <Card className="hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between text-secondary mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider">Total Students</span>
              <div className="p-2 rounded-xl bg-background text-foreground">
                <Users size={18} />
              </div>
            </div>
            <div className="flex items-baseline justify-between">
              <h3 className="text-3xl font-bold font-system text-headline text-foreground">348</h3>
              <StatusBadge status="success">+14.2%</StatusBadge>
            </div>
            <p className="text-xs text-secondary mt-2">Active enrollments across 12 programs</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between text-secondary mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider">Monthly Revenue</span>
              <div className="p-2 rounded-xl bg-background text-foreground">
                <DollarSign size={18} />
              </div>
            </div>
            <div className="flex items-baseline justify-between">
              <h3 className="text-3xl font-bold font-system text-headline text-foreground">248,500 <span className="text-sm font-normal text-secondary">MAD</span></h3>
              <StatusBadge status="success">+8.1%</StatusBadge>
            </div>
            <p className="text-xs text-secondary mt-2">Collection rate: 94.2%</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between text-secondary mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider">New Leads</span>
              <div className="p-2 rounded-xl bg-background text-foreground">
                <UserPlus size={18} />
              </div>
            </div>
            <div className="flex items-baseline justify-between">
              <h3 className="text-3xl font-bold font-system text-headline text-foreground">64</h3>
              <StatusBadge status="success">+22.4%</StatusBadge>
            </div>
            <p className="text-xs text-secondary mt-2">18 pending admissions meetings</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between text-secondary mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider">Attendance Rate</span>
              <div className="p-2 rounded-xl bg-background text-foreground">
                <TrendingUp size={18} />
              </div>
            </div>
            <div className="flex items-baseline justify-between">
              <h3 className="text-3xl font-bold font-system text-headline text-foreground">91.8%</h3>
              <StatusBadge status="success">+1.5%</StatusBadge>
            </div>
            <p className="text-xs text-secondary mt-2">Average across all active groups</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Revenue & Registrations */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Revenue Analytics (MAD)</CardTitle>
              <CardDescription>Monthly comparison for academic year 2026</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 mb-6">
                <span className="w-3 h-3 rounded-full bg-accent"></span>
                <span className="text-xs font-medium text-secondary">Tuition Fees</span>
              </div>

              {/* Mock Visual Bar Chart */}
              <div className="h-64 flex items-end justify-between gap-3 pt-6 px-4 border-b border-material-border">
                {[
                  { month: 'Sep', amount: 180000, height: '60%' },
                  { month: 'Oct', amount: 210000, height: '75%' },
                  { month: 'Nov', amount: 235000, height: '85%' },
                  { month: 'Dec', amount: 248500, height: '95%' },
                  { month: 'Jan', amount: 220000, height: '80%' },
                  { month: 'Feb', amount: 240000, height: '90%' },
                ].map((bar, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                    <div className="text-[10px] font-medium text-secondary opacity-0 group-hover:opacity-100 transition-opacity">
                      {(bar.amount).toLocaleString()} MAD
                    </div>
                    <div
                      className="w-full bg-success group-hover:bg-accent rounded-t-lg transition-all duration-300 apple-press"
                      style={{ height: bar.height }}
                    ></div>
                    <span className="text-xs font-medium text-secondary pb-2">{bar.month}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between pt-4 text-xs text-secondary">
                <span>Target: 250,000 MAD / month</span>
                <span className="font-medium font-system text-headline text-foreground">99.4% of target achieved</span>
              </div>
            </CardContent>
          </Card>

          {/* Recent Registrations Table */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Student Registrations</CardTitle>
              <CardDescription>Latest enrollments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-material-border text-xs font-semibold text-secondary uppercase tracking-wider">
                      <th className="pb-3 font-medium">Student Name</th>
                      <th className="pb-3 font-medium">Program</th>
                      <th className="pb-3 font-medium">City</th>
                      <th className="pb-3 font-medium">Status</th>
                      <th className="pb-3 font-medium text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-material-border text-sm">
                    {[
                      { name: 'Youssef Alami', program: 'Professional English B2', city: 'Casablanca', status: 'Enrolled', amount: '3,500 MAD' },
                      { name: 'Fatima Zahra Bennani', program: 'Full-Stack Web Dev', city: 'Rabat', status: 'Enrolled', amount: '6,000 MAD' },
                      { name: 'Mehdi Tazi', program: 'Business French', city: 'Marrakech', status: 'Pending', amount: '2,800 MAD' },
                      { name: 'Salma Chraibi', program: 'Digital Marketing', city: 'Casablanca', status: 'Enrolled', amount: '4,200 MAD' },
                    ].map((row, i) => (
                      <tr key={i} className="hover:bg-background/60 transition-colors">
                        <td className="py-3.5 font-medium text-foreground">{row.name}</td>
                        <td className="py-3.5 text-secondary">{row.program}</td>
                        <td className="py-3.5 text-secondary">{row.city}</td>
                        <td className="py-3.5">
                          <StatusBadge status={row.status === 'Enrolled' ? 'success' : 'warning'}>{row.status}</StatusBadge>
                        </td>
                        <td className="py-3.5 text-right font-medium text-foreground">{row.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Col: Today's Sessions & Quick Actions */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Today's Sessions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { time: '09:00 - 12:00', title: 'Advanced English B2', room: 'Room 101', trainer: 'Mme. Kabbaj', students: 18 },
                  { time: '14:00 - 17:00', title: 'React & Spring Boot', room: 'Lab 03', trainer: 'Amine Lahlou', students: 14 },
                  { time: '18:00 - 20:30', title: 'Business French', room: 'Room 102', trainer: 'Karim Bennani', students: 12 },
                ].map((session, i) => (
                  <div key={i} className="p-4 border border-material-border bg-material-strong rounded-2xl hover:border-foreground transition-all">
                    <div className="flex items-center justify-between text-xs font-medium text-secondary mb-1">
                      <span className="flex items-center gap-1"><Clock size={12} /> {session.time}</span>
                      <span className="px-2 py-0.5 rounded bg-card border border-material-border text-secondary text-xs">{session.room}</span>
                    </div>
                    <h4 className="font-medium text-foreground text-sm font-system text-headline">{session.title}</h4>
                    <p className="text-xs text-secondary mt-1">Trainer: {session.trainer} • {session.students} students</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-between" size="default">
                  <span>+ Register New Student</span>
                  <span className="text-xs text-secondary">Shortcut: N</span>
                </Button>
                <Button variant="outline" className="w-full justify-between" size="default">
                  <span>+ Add Lead to Pipeline</span>
                  <span className="text-xs text-secondary">Shortcut: L</span>
                </Button>
                <Button variant="accent" className="w-full justify-between" size="default">
                  <span>Record Fee Payment</span>
                  <span className="text-xs bg-white text-black px-1.5 py-0.5 rounded font-bold">MAD</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
