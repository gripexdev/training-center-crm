import React from 'react'
import { Search, Filter, ArrowLeft, ArrowRight, Plus } from 'lucide-react'

export interface Column<T> {
  key: keyof T | string
  header: string
  render?: (value: any, row: T) => React.ReactNode
  className?: string
}

export interface DataTableProps<T> {
  columns: Column<T>[]
  data: T[]
  searchPlaceholder?: string
  searchKey?: keyof T | string
  actions?: (row: T) => React.ReactNode
  pageSize?: number
  title?: string
  subtitle?: string
  onAdd?: () => void
  addButtonText?: string
}

export function DataTable<T extends Record<string, any>>({
  columns,
  data,
  searchPlaceholder = 'Search...',
  searchKey,
  actions,
  pageSize = 10,
  title,
  subtitle,
  onAdd,
  addButtonText = 'Add Item',
}: DataTableProps<T>) {
  const [searchTerm, setSearchTerm] = React.useState('')
  const [currentPage, setCurrentPage] = React.useState(1)

  // Filter data based on search
  const filteredData = React.useMemo(() => {
    if (!searchTerm) return data
    const key = searchKey || (columns[0]?.key as string)
    return data.filter((row: any) => {
      const value = row[key]
      if (typeof value === 'string') {
        return value.toLowerCase().includes(searchTerm.toLowerCase())
      }
      return false
    })
  }, [data, searchTerm, searchKey, columns])

  // Pagination
  const totalPages = Math.ceil(filteredData.length / pageSize)
  const paginatedData = React.useMemo(() => {
    const start = (currentPage - 1) * pageSize
    return filteredData.slice(start, start + pageSize)
  }, [filteredData, currentPage, pageSize])

  const handlePageChange = (page: number) => {
    setCurrentPage(Math.max(1, Math.min(totalPages, page)))
  }

  return (
    <div className="space-y-6">
      {/* Header with title and actions */}
      {(title || subtitle || onAdd) && (
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            {title && <h1 className="text-2xl font-bold tracking-tight text-[#111111]">{title}</h1>}
            {subtitle && <p className="text-sm text-[#858585]">{subtitle}</p>}
          </div>
          {onAdd && (
            <button
              onClick={onAdd}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111111] text-white text-xs font-semibold hover:bg-black transition-all shadow-sm"
            >
              <Plus size={16} /> {addButtonText}
            </button>
          )}
        </div>
      )}

      {/* Main Card */}
      <div className="bg-white rounded-2xl p-6 border border-[#EAEAEA] shadow-sm">
        {/* Controls / Filter Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-6">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-[#858585]" />
            <input
              type="text"
              placeholder={searchPlaceholder}
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value)
                setCurrentPage(1)
              }}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-[#EAEAEA] bg-[#FAFAF8] text-xs text-[#111111] outline-none focus:border-[#111111] transition-colors"
            />
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-[#EAEAEA] bg-[#FAFAF8] text-xs font-medium text-[#111111] hover:bg-[#EAEAEA]/50 transition-colors">
              <Filter size={14} /> Filter
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#EAEAEA] text-xs font-semibold text-[#858585] uppercase tracking-wider">
                {columns.map((column) => (
                  <th key={String(column.key)} className={`pb-3 font-medium ${column.className || ''}`}>
                    {column.header}
                  </th>
                ))}
                {actions && (
                  <th className="pb-3 font-medium text-right">Actions</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAEAEA] text-sm">
              {paginatedData.map((row: any, index: number) => (
                <tr key={row.id || index} className="hover:bg-[#FAFAF8]/60 transition-colors">
                  {columns.map((column) => (
                    <td key={String(column.key)} className="py-3.5">
                      {column.render ? column.render((row as any)[column.key], row) : (row as any)[column.key]}
                    </td>
                  ))}
                  {actions && (
                    <td className="py-3.5 text-right">
                      <div className="flex items-center justify-end gap-1">
                        {actions(row)}
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between pt-4 mt-4 border-t border-[#EAEAEA] text-xs text-[#858585]">
            <span>
              Showing {((currentPage - 1) * pageSize) + 1} to{' '}
              {Math.min(currentPage * pageSize, filteredData.length)} of {filteredData.length} entries
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-3 py-1.5 rounded-lg border border-[#EAEAEA] bg-[#FAFAF8] text-[#858585] opacity-50 cursor-not-allowed font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-100"
              >
                <ArrowLeft size={14} />
              </button>
              <span className="text-[#858585] mx-2">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-3 py-1.5 rounded-lg border border-[#EAEAEA] bg-[#FAFAF8] text-[#858585] opacity-50 cursor-not-allowed font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-100"
              >
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}