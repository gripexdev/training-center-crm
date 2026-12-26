import React from 'react'
import {
  Users, UserPlus, UserCheck, Loader2, XCircle,
  Search, Edit, Trash, Star, CheckCircle,
  Calendar, Clock, FileText, FileMinus, Shield,
  Filter, Menu, Map, Folder, FolderOpen,
  Location, Phone as PhoneIcon, Mail, ExternalLink,
  Info, MoreHorizontal, Export, Save, RefreshCcw
} from 'lucide-react'

export const PaymentTable: React.FC = () => {
  const mockPayments = [
    { id: '1', studentId: '1', leadId: null, relatedEntityType: 'student', relatedEntityId: '1', amountMad: 15000, paymentMethod: 'Bank Transfer', paymentDate: '2024-01-20', dueDate: '2024-01-20', description: 'Course fee - Advanced Web Development', receiptNumber: 'REC-2024-001', status: 'Completed', transactionId: 'TXN-001' },
    { id: '2', studentId: '2', leadId: null, relatedEntityType: 'student', relatedEntityId: '2', amountMad: 8500, paymentMethod: 'Credit Card', paymentDate: '2024-01-25', dueDate: '2024-01-25', description: 'Course fee - Digital Marketing', receiptNumber: 'REC-2024-002', status: 'Completed', transactionId: 'TXN-002' },
    { id: '3', studentId: '3', leadId: null, relatedEntityType: 'student', relatedEntityId: '3', amountMad: 5500, paymentMethod: 'Cash', paymentDate: '2024-01-18', dueDate: '2024-01-20', description: 'Course fee - Graphic Design', receiptNumber: 'REC-2024-003', status: 'Pending', transactionId: 'TXN-003' },
  ]

  return (
    <div className="rounded-lg bg-card border border-border p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-primary">Payments & Financial Management</h2>
          <p className="text-muted text-sm">3 payments recorded</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:opacity-90 transition-opacity">
            <UserPlus className="w-4 h-4" /> Record Payment
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border/50">
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Student</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Amount</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Method</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Date</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Due Date</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Status</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Receipt</th>
              <th className="text-right text-xs font-medium text-muted uppercase tracking-wider">Transaction</th>
              <th className="text-right text-xs font-medium text-muted uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockPayments.map((payment) => (
              <tr key={payment.id} className="border-b border-border/50 hover:bg-border/5 transition-colors">
                <td className="font-medium">{payment.relatedEntityType === 'student' ? 'Student ' + payment.relatedEntityId : 'Lead ' + payment.relatedEntityId}</td>
                <td>
                  {payment.amountMad.toLocaleString()} MAD
                </td>
                <td>
                  <span className={`px-2 py-1 rounded text-xs ${payment.paymentMethod === 'Bank Transfer' ? 'bg-info/10 text-info' : payment.paymentMethod === 'Credit Card' ? 'bg-primary/10 text-primary' : 'bg-warning/10 text-warning'}`}>
                    {payment.paymentMethod}
                  </span>
                </td>
                <td>{payment.paymentDate}</td>
                <td>{payment.dueDate}</td>
                <td>
                  <span className={`px-2 py-1 rounded text-xs ${payment.status === 'Completed' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'}`}>
                    {payment.status}
                  </span>
                </td>
                <td>{payment.receiptNumber}</td>
                <td>{payment.transactionId}</td>
                <td className="text-right">
                  <button className="text-info hover:text-primary text-sm underline">View</button>
                  <button className="text-error text-sm hover:text-warning underline ml-3">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="py-8 text-center">
        <p className="text-muted/60">Track all payments and financial transactions</p>
      </div>
    </div>
  )
}