import React from 'react'
import {
  Star, AlertCircle, CheckCircle, XCircle, Mail as MailIcon
} from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts'

interface StudentStats {
  label: string
  count: number
  color: string
}

interface RevenueStats {
  label: string
  revenue: number
  color: string
}

export const Dashboard: React.FC = () => {
  // Sample data - in production this would come from API
  const studentStats: StudentStats[] = [
    { label: 'Total Students', count: 128, color: '#10B981' },
    { label: 'Active this Month', count: 24, color: '#3B82F6' },
    { label: 'New Leads', count: 45, color: '#F59E0B' },
    { label: 'Pending Payments', count: 12, color: '#EF4444' },
  ]

  const revenueStats: RevenueStats[] = [
    { label: 'This Month', revenue: 245000, color: '#10B981' },
    { label: 'Last Month', revenue: 198000, color: '#3B82F6' },
    { label: 'Year to Date', revenue: 1250000, color: '#A4E45B' },
  ]

  return (
    <div className="space-y-6">
      {/* Key Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {studentStats.map((stat, index) => (
          <div
            key={index}
            className="rounded-lg bg-card border border-border p-5 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-baseline justify-between mb-2">
              <span className="text-sm text-muted capitalize">{stat.label}</span>
              <span className="text-xs text-muted hover mt-1">+{stat.count > 0 ? '12%' : '0'} vs last month</span>
            </div>
            <div className="flex items-end h-24">
              <span
                className={`text-3xl font-bold ${stat.color}`}
              >
                {stat.count}
              </span>
            </div>
          </div>
        ))}

        {/* Revenue card */}
        <div
          key={4}
          className="rounded-lg bg-card border border-border p-5 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex items-baseline justify-between mb-2">
            <span className="text-sm text-muted">Revenue This Month</span>
            <span className="text-xs text-muted">+8.5%</span>
          </div>
          <div className="flex items-end h-24">
            <span
              className="text-3xl font-bold text-primary"
            >
              {revenueStats[0].revenue.toLocaleString()} MAD
            </span>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Students by Grade Chart */}
        <div className="rounded-lg bg-card border border-border p-6 shadow-sm">
          <h3 className="text-lg font-bold text-primary mb-4">Students by Level</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={[
              { level: 'Beginner', students: 45, color: '#10B981' },
              { level: 'Intermediate', students: 52, color: '#3B82F6' },
              { level: 'Advanced', students: 31, color: '#A4E45B' },
            ]}>
              <XAxis dataKey="label" stroke="#EAEAEA" />
              <YAxis
                domain={[0, 60]}
                stroke="#EAEAEA"
                tick={{ fontSize: 10, fill: '#858585' }}
              />
              <Tooltip
                content={({ active, payload }) => active ? `<span className="text-primary">${payload[0].value}</span>` : null}
                className="recharts-tooltip"
              />
              <Legend
                verticalAlign="bottom"
                height={36}
                fontSize={12}
              />
              {studentStats.map((stat, i) => (
                <Bar
                  key={i}
                  dataKey="label"
                  fill={stat.color}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue Trend Chart */}
        <div className="rounded-lg bg-card border border-border p-6 shadow-sm">
          <h3 className="text-lg font-bold text-primary mb-4">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={[
              { month: 'Jan', revenue: 85000 },
              { month: 'Feb', revenue: 92000 },
              { month: 'Mar', revenue: 78000 },
              { month: 'Apr', revenue: 105000 },
              { month: 'May', revenue: 97000 },
              { month: 'Jun', revenue: 112000 },
            ]}>
              <XAxis dataKey="month" stroke="#EAEAEA" tick={{ fontSize: 10, fill: '#858585' }} />
              <YAxis
                domain={[0, 120000]}
                stroke="#EAEAEA"
                tick={{ fontSize: 10, fill: '#858585' }}
              />
              <Tooltip
                content={({ active, payload }) => active ? `<span>₪ ${payload[0].payload.revenue.toLocaleString()} MAD</span>` : null}
                className="recharts-tooltip"
              />
              <Legend
                verticalAlign="bottom"
                height={36}
                fontSize={12}
              />
              {revenueStats.map((stat, i) => (
                <Bar
                  key={i}
                  dataKey="month"
                  fill={stat.color}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="rounded-lg bg-card border border-border p-6 shadow-sm">
        <h3 className="text-lg font-bold text-primary mb-4">Recent Activity</h3>
        <div className="space-y-3 max-h-80 overflow-y-auto">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-border/50">
            <Star className="w-5 h-5 text-primary" />
            <div>
              <p className="font-medium text-primary">New student enrollment</p>
              <p className="text-xs text-muted">Ahmed Benali enrolled in Advanced Course</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-lg bg-border/50">
            <CheckCircle className="w-5 h-5 text-success" />
            <div>
              <p className="font-medium text-success">Payment received</p>
              <p className="text-xs text-muted">€2,500 from Fatima Zahra - Payment confirmed</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-lg bg-border/50">
            <AlertCircle className="w-5 h-5 text-warning" />
            <div>
              <p className="font-medium text-warning">Follow-up needed</p>
              <p className="text-xs text-muted">Follow up with 3 overdue leads</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-lg bg-border/50">
            <MailIcon className="w-5 h-5 text-info" />
            <div>
              <p className="font-medium text-info">New lead</p>
              <p className="text-xs text-muted">Contact form submission from web</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}