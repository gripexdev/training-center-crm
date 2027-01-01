import React, { useState, useCallback } from 'react'
import { DataTable, type Column } from './shared/DataTable'
import { StatusBadge } from './shared/StatusBadge'
import { ActionButton } from './shared/ActionButton'
import { PaymentForm } from './PaymentForm'
import { usePaginatedApi } from '../hooks/usePaginatedApi'
import { useApi } from '../hooks/useApi'
import type { Payment, Student } from '../types'
import { useAuth } from './AuthContext'
import { Button } from './ui/button'

export const PaymentTable: React.FC = () => {
  const { data, loading, error, totalElements, totalPages, currentPage, pageSize, fetchData, refetch } = usePaginatedApi<Payment>('/api/payments')
  const { data: students } = useApi<Student[]>('/api/students')
  const { token } = useAuth()
  const [formOpen, setFormOpen] = useState(false)
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null)

  const handleAdd = useCallback(() => {
    setSelectedPayment(null)
    setFormOpen(true)
  }, [])

  const handleEdit = useCallback((payment: Payment) => {
    setSelectedPayment(payment)
    setFormOpen(true)
  }, [])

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

  const handlePageChange = useCallback((page: number) => {
    fetchData({ page, size: pageSize, search: '' })
  }, [fetchData, pageSize])

  const handleSearch = useCallback((query: string) => {
    fetchData({ page: 0, size: pageSize, search: query })
  }, [fetchData, pageSize])

  if (loading) {
    return (
      <div className="text-center py-8 text-secondary" role="status" aria-live="polite">
        <span className="spinner mr-2" aria-hidden="true">⟳</span>
        Loading payments...
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-8" role="alert">
        <p className="text-error mb-2 font-medium">Failed to load payments</p>
        <p className="text-xs text-secondary mb-4">{error}</p>
        <Button onClick={() => refetch()} variant="outline">
          Try Again
        </Button>
      </div>
    )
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

  return (
    <>
      <DataTable<Payment>
        columns={columns}
        data={data || []}
        totalElements={totalElements}
        totalPages={totalPages}
        currentPage={currentPage}
        pageSizeProp={pageSize}
        onPageChange={handlePageChange}
        onSearch={handleSearch}
        searchPlaceholder="Search by payment ID, status..."
        searchKeys={['id', 'status', 'transactionId', 'amountMad']}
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
        students={students || []}
        onSubmit={handleSubmit}
      />
    </>
  )
}