import React from 'react'
import { Plus, Download, Search, Filter, CreditCard, CheckCircle2, AlertCircle, Clock } from 'lucide-react'

export const PaymentTable: React.FC = () => {
  const mockPayments = [
    { id: '1', student: 'Ahmed Benali', course: 'React Modern Development', amount: '2500.00 MAD', date: '2024-03-10', method: 'Credit Card', status: 'Completed' },
    { id: '2', student: 'Fatima Zahra', course: 'React Modern Development', amount: '2500.00 MAD', date: '2024-03-12', method: 'Bank Transfer', status: 'Pending' },
    { id: '3', student: 'Mohammed Elami', course: 'Python for Data Science', amount: '1200.00 MAD', date: '2024-03-14', method: 'Cash', status: 'Completed' },
    { id: '4', student: 'Khadija Abidi', course: 'UX/UI Design', amount: '1800.00 MAD', date: '2024-03-15', method: 'Credit Card', status: 'Failed' },
    { id: '5', student: 'Youssef Bennani', course: 'Java Spring Boot', amount: '3000.00 MAD', date: '2024-03-16', method: 'Bank Transfer', status: 'Completed' },
  ]

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#111111]">Financial Transactions</h1>
          <p className="text-sm text-[#858585]">Track course fees, student payments, and billing history.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#EAEAEA] bg-white text-[#111111] text-xs font-semibold hover:bg-[#FAFAF8] transition-all shadow-sm">
            <Download size={16} /> Export Report
          </button>
          <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111111] text-white text-xs font-semibold hover:bg-black transition-all shadow-sm">
            <Plus size={16} /> New Payment
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-[#EAEAEA] shadow-sm">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-6">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-[#858585]" />
            <input
              type="text"
              placeholder="Search by student or ID..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-[#EAEAEA] bg-[#FAFAF8] text-xs text-[#111111] outline-none focus:border-[#111111] transition-colors"
            />
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-[#EAEAEA] bg-[#FAFAF8] text-xs font-medium text-[#111111] hover:bg-[#EAEAEA]/50 transition-colors">
              <Filter size={14} /> Filter
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#EAEAEA] text-xs font-semibold text-[#858585] uppercase tracking-wider">
                <th className="pb-3 font-medium">Student</th>
                <th className="pb-3 font-medium">Course</th>
                <th className="pb-3 font-medium">Date</th>
                <th className="pb-3 font-medium">Amount</th>
                <th className="pb-3 font-medium">Method</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAEAEA] text-sm">
              {mockPayments.map((payment) => (
                <tr key={payment.id} className="hover:bg-[#FAFAF8]/60 transition-colors">
                  <td className="py-3.5 font-medium text-[#111111]">{payment.student}</td>
                  <td className="py-3.5 text-[#858585]">{payment.course}</td>
                  <td className="py-3.5 text-[#858585]">{payment.date}</td>
                  <td className="py-3.5 font-bold text-[#111111]">{payment.amount}</td>
                  <td className="py-3.5">
                    <div className="flex items-center gap-1.5 text-[#111111]">
                      <CreditCard size={14} className="text-[#858585]" />
                      <span>{payment.method}</span>
                    </div>
                  </td>
                  <td className="py-3.5">
                    {payment.status === 'Completed' && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
                        <CheckCircle2 size={14} /> {payment.status}
                      </span>
                    )}
                    {payment.status === 'Pending' && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700">
                        <Clock size={14} /> {payment.status}
                      </span>
                    )}
                    {payment.status === 'Failed' && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-rose-50 text-rose-700">
                        <AlertCircle size={14} /> {payment.status}
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 text-right">
                    <button className="p-1.5 text-[#858585] hover:text-[#111111] hover:bg-[#FAFAF8] rounded-lg transition-all">
                      <Download size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between pt-4 mt-4 border-t border-[#EAEAEA] text-xs text-[#858585]">
          <span>Total Volume: 11,000.00 MAD</span>
          <div className="flex items-center gap-2">
            <button disabled className="px-3 py-1.5 rounded-lg border border-[#EAEAEA] bg-[#FAFAF8] text-[#858585] opacity-50 cursor-not-allowed font-medium">Previous</button>
            <button disabled className="px-3 py-1.5 rounded-lg border border-[#EAEAEA] bg-[#FAFAF8] text-[#858585] opacity-50 cursor-not-allowed font-medium">Next</button>
          </div>
        </div>
      </div>
    </div>
  )
}
