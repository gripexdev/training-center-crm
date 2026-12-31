import React, { useState } from 'react'
import { DataTable, type Column } from './shared/DataTable'
import { StatusBadge } from './shared/StatusBadge'
import { ActionButton } from './shared/ActionButton'
import { PaymentForm } from './PaymentForm'
import { useApi } from '../hooks/useApi'
import type { Payment, Student } from '../types'
import { useAuth } from './AuthContext'

export const PaymentTable: React.FC = () => {
  const { data, loading, error, refetch } = useApi<Payment[]>('/api/payments')
  const { data: studentsData } = useApi<Student[]>('/api/students')
  const { token } = useAuth()
  const [formOpen, setFormOpen] = useState(false)
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null)

  const handleAdd = () => {
    setSelectedPayment(null)
    setFormOpen(true)
  }

  const handleEdit = (payment: Payment) => {
    setSelectedPayment(payment)
    setFormOpen(true)
  }

  const handleSubmit = async (paymentData: Partial<Payment>) => {
    if (!token) return
    try {
      const url = selectedPayment ? `/api/payments/${selectedPayment.id}` : '/api/payments'
      const method = selectedPayment ? 'PUT' : 'POST'

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(paymentData)
      })

      if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'Failed to save payment' }))
        throw new Error(error.message || 'Failed to save payment')
      }
      setFormOpen(false)
      setSelectedPayment(null)
      refetch()
    } catch (e) {
      console.error('Error saving payment:', e)
    }
  }

  const columns: Column<Payment>[] = [
    { key: 'id', header: 'Payment ID', sortable: true },
    {
      key: 'amountMad',
      header: 'Amount (MAD)',
      sortable: true,
      render: (value) => `${value?.toLocaleString() || '0'} MAD`,
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value) => <StatusBadge status={value || 'Unknown'} />,
    },
    { key: 'createdAt', header: 'Date', sortable: true },
  ]

  if (loading) {
    return <div className="text-center py-8">Loading payments...</div>
  }

  if (error) {
    return <div className="text-center py-8 text-error">Error: {error}</div>
  }

  return (
    <>
      <DataTable<Payment>
        columns={columns}
        data={data || []}
        searchPlaceholder="Search by student, transaction..."
        actions={(payment) => (
          <>
            <ActionButton type="edit" onClick={() => handleEdit(payment)} />
            <ActionButton type="download" onClick={() => console.log('Download receipt', payment.id)} />
          </>
        )}
        onAdd={handleAdd}
        addButtonText="Add Payment"
        title="Payment Management"
        subtitle="View and manage student payments, track transaction status."
      />
      <PaymentForm
        open={formOpen}
        onOpenChange={setFormOpen}
        payment={selectedPayment}
        students={studentsData || []}
        onSubmit={handleSubmit}
      />
    </>
  )
}