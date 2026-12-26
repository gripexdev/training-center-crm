import React from 'react'
import { Users, TrendingUp, DollarSign, UserPlus, Clock, ArrowUpRight } from 'lucide-react'

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8 pb-12">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#111111]">Executive Overview</h1>
          <p className="text-sm text-[#858585]">Welcome back, Director. Here is what's happening at your Casablanca Center today.</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#A4E45B]/20 text-[#111111]">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
            Academic Year 2026-2027
          </span>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white rounded-2xl p-6 border border-[#EAEAEA] shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between text-[#858585] mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider">Total Students</span>
            <div className="p-2 rounded-xl bg-[#FAFAF8] text-[#111111]">
              <Users size={18} />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <h3 className="text-3xl font-bold tracking-tight text-[#111111]">348</h3>
            <span className="flex items-center text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              <ArrowUpRight size={14} className="mr-0.5" /> +14.2%
            </span>
          </div>
          <p className="text-xs text-[#858585] mt-2">Active enrollments across 12 programs</p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-[#EAEAEA] shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between text-[#858585] mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider">Monthly Revenue</span>
            <div className="p-2 rounded-xl bg-[#FAFAF8] text-[#111111]">
              <DollarSign size={18} />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <h3 className="text-3xl font-bold tracking-tight text-[#111111]">248,500 <span className="text-sm font-normal text-[#858585]">MAD</span></h3>
            <span className="flex items-center text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              <ArrowUpRight size={14} className="mr-0.5" /> +8.1%
            </span>
          </div>
          <p className="text-xs text-[#858585] mt-2">Collection rate: 94.2%</p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-[#EAEAEA] shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between text-[#858585] mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider">New Leads</span>
            <div className="p-2 rounded-xl bg-[#FAFAF8] text-[#111111]">
              <UserPlus size={18} />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <h3 className="text-3xl font-bold tracking-tight text-[#111111]">64</h3>
            <span className="flex items-center text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              <ArrowUpRight size={14} className="mr-0.5" /> +22.4%
            </span>
          </div>
          <p className="text-xs text-[#858585] mt-2">18 pending admissions meetings</p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-[#EAEAEA] shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between text-[#858585] mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider">Attendance Rate</span>
            <div className="p-2 rounded-xl bg-[#FAFAF8] text-[#111111]">
              <TrendingUp size={18} />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <h3 className="text-3xl font-bold tracking-tight text-[#111111]">91.8%</h3>
            <span className="flex items-center text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              <ArrowUpRight size={14} className="mr-0.5" /> +1.5%
            </span>
          </div>
          <p className="text-xs text-[#858585] mt-2">Average across all active groups</p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Revenue & Registrations */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-[#EAEAEA] shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-[#111111]">Revenue Analytics (MAD)</h3>
                <p className="text-xs text-[#858585]">Monthly comparison for academic year 2026</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#A4E45B]"></span>
                <span className="text-xs font-medium text-[#858585]">Tuition Fees</span>
              </div>
            </div>

            {/* Mock Visual Bar Chart */}
            <div className="h-64 flex items-end justify-between gap-3 pt-6 px-4 border-b border-[#EAEAEA]">
              {[
                { month: 'Sep', amount: 180000, height: '60%' },
                { month: 'Oct', amount: 210000, height: '75%' },
                { month: 'Nov', amount: 235000, height: '85%' },
                { month: 'Dec', amount: 248500, height: '95%' },
                { month: 'Jan', amount: 220000, height: '80%' },
                { month: 'Feb', amount: 240000, height: '90%' },
              ].map((bar, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                  <div className="text-[10px] font-medium text-[#858585] opacity-0 group-hover:opacity-100 transition-opacity">
                    {(bar.amount).toLocaleString()} MAD
                  </div>
                  <div
                    className="w-full bg-[#111111] group-hover:bg-[#A4E45B] rounded-t-lg transition-all duration-300"
                    style={{ height: bar.height }}
                  ></div>
                  <span className="text-xs font-medium text-[#858585] pb-2">{bar.month}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between pt-4 text-xs text-[#858585]">
              <span>Target: 250,000 MAD / month</span>
              <span className="font-semibold text-[#111111]">99.4% of target achieved</span>
            </div>
          </div>

          {/* Recent Registrations Table */}
          <div className="bg-white rounded-2xl p-6 border border-[#EAEAEA] shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-[#111111]">Recent Student Registrations</h3>
              <button className="text-xs font-semibold text-[#111111] hover:underline">View All →</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#EAEAEA] text-xs font-semibold text-[#858585] uppercase tracking-wider">
                    <th className="pb-3 font-medium">Student Name</th>
                    <th className="pb-3 font-medium">Program</th>
                    <th className="pb-3 font-medium">City</th>
                    <th className="pb-3 font-medium">Status</th>
                    <th className="pb-3 font-medium text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAEAEA] text-sm">
                  {[
                    { name: 'Youssef Alami', program: 'Professional English B2', city: 'Casablanca', status: 'Enrolled', amount: '3,500 MAD' },
                    { name: 'Fatima Zahra Bennani', program: 'Full-Stack Web Dev', city: 'Rabat', status: 'Enrolled', amount: '6,000 MAD' },
                    { name: 'Mehdi Tazi', program: 'Business French', city: 'Marrakech', status: 'Pending', amount: '2,800 MAD' },
                    { name: 'Salma Chraibi', program: 'Digital Marketing', city: 'Casablanca', status: 'Enrolled', amount: '4,200 MAD' },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-[#FAFAF8]/60 transition-colors">
                      <td className="py-3.5 font-medium text-[#111111]">{row.name}</td>
                      <td className="py-3.5 text-[#858585]">{row.program}</td>
                      <td className="py-3.5 text-[#858585]">{row.city}</td>
                      <td className="py-3.5">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${row.status === 'Enrolled' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${row.status === 'Enrolled' ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
                          {row.status}
                        </span>
                      </td>
                      <td className="py-3.5 text-right font-semibold text-[#111111]">{row.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Col: Today's Sessions & Quick Actions */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-[#EAEAEA] shadow-sm">
            <h3 className="text-lg font-bold text-[#111111] mb-4">Today's Sessions</h3>
            <div className="space-y-3">
              {[
                { time: '09:00 - 12:00', title: 'Advanced English B2', room: 'Room 101', trainer: 'Mme. Kabbaj', students: 18 },
                { time: '14:00 - 17:00', title: 'React & Spring Boot', room: 'Lab 03', trainer: 'Amine Lahlou', students: 14 },
                { time: '18:00 - 20:30', title: 'Business French', room: 'Room 102', trainer: 'Karim Bennani', students: 12 },
              ].map((session, i) => (
                <div key={i} className="p-4 rounded-xl border border-[#EAEAEA] bg-[#FAFAF8]/50 hover:border-[#111111] transition-all">
                  <div className="flex items-center justify-between text-xs font-medium text-[#858585] mb-1">
                    <span className="flex items-center gap-1"><Clock size={12} /> {session.time}</span>
                    <span className="px-2 py-0.5 rounded bg-white border border-[#EAEAEA]">{session.room}</span>
                  </div>
                  <h4 className="font-bold text-[#111111] text-sm">{session.title}</h4>
                  <p className="text-xs text-[#858585] mt-1">Trainer: {session.trainer} • {session.students} students</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#EAEAEA] shadow-sm">
            <h3 className="text-lg font-bold text-[#111111] mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full text-left px-4 py-3 rounded-xl border border-[#EAEAEA] hover:border-[#111111] bg-[#FAFAF8] text-sm font-medium text-[#111111] transition-all flex items-center justify-between">
                <span>+ Register New Student</span>
                <span className="text-xs text-[#858585]">Shortcut: N</span>
              </button>
              <button className="w-full text-left px-4 py-3 rounded-xl border border-[#EAEAEA] hover:border-[#111111] bg-[#FAFAF8] text-sm font-medium text-[#111111] transition-all flex items-center justify-between">
                <span>+ Add Lead to Pipeline</span>
                <span className="text-xs text-[#858585]">Shortcut: L</span>
              </button>
              <button className="w-full text-left px-4 py-3 rounded-xl border border-[#111111] bg-[#111111] text-sm font-medium text-white transition-all flex items-center justify-between shadow-sm">
                <span>Record Fee Payment</span>
                <span className="text-xs bg-[#A4E45B] text-black px-1.5 py-0.5 rounded font-bold">MAD</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
