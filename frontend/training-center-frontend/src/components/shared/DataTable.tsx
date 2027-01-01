import React from 'react'
import { Search, Filter, ArrowLeft, ArrowRight, Plus, Check, X } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface Column<T> {
  key: keyof T | string
  header: string
  render?: (value: any, row: T) => React.ReactNode
  className?: string
  sortable?: boolean
  ariaLabel?: string
}

export type SortDirection = 'asc' | 'desc' | null

export interface DataTableProps<T> {
  columns: Column<T>[]
  data: T[]
  searchPlaceholder?: string
  searchKeys?: (keyof T)[]
  actions?: (row: T) => React.ReactNode
  pageSize?: number
  title?: string
  subtitle?: string
  onAdd?: () => void
  addButtonText?: string
  selectable?: boolean
  selectedIds?: (string | number)[]
  onSelectionChange?: (ids: (string | number)[]) => void
  // Server-side pagination props
  totalElements?: number
  totalPages?: number
  currentPage?: number
  pageSizeProp?: number
  onPageChange?: (page: number) => void
  onSearch?: (search: string) => void
  disableClientPagination?: boolean
}

export function DataTable<T extends Record<string, any>>({
  columns,
  data,
  searchPlaceholder = 'Search...',
  searchKeys: searchKeysProp,
  actions,
  pageSize = 10,
  title,
  subtitle,
  onAdd,
  addButtonText = 'Add Item',
  selectable = false,
  selectedIds = [],
  onSelectionChange,
  totalElements: serverTotalElements,
  totalPages: serverTotalPages,
  currentPage: serverCurrentPage,
  pageSizeProp = pageSize,
  onPageChange,
  onSearch,
  disableClientPagination = false,
}: DataTableProps<T>) {
  const [localPage, setLocalPage] = React.useState(1)
  const [sortConfig, setSortConfig] = React.useState<{ key: string; direction: SortDirection }>({ key: '', direction: null })
  const [localSelectedIds, setLocalSelectedIds] = React.useState<(string | number)[]>(selectedIds)
  const [searchTerm, setSearchTerm] = React.useState('')

  // Sync local selection with external prop
  React.useEffect(() => {
    setLocalSelectedIds(selectedIds)
  }, [selectedIds])

  // Handle row selection
  const handleSelectRow = (id: string | number) => {
    const newSelected = localSelectedIds.includes(id)
      ? localSelectedIds.filter(i => i !== id)
      : [...localSelectedIds, id]
    setLocalSelectedIds(newSelected)
    onSelectionChange?.(newSelected)
  }

  const handleSelectAll = () => {
    const currentIds = paginatedData.map(row => (row.id ?? row._id ?? row.index) as string | number)
    const allSelected = currentIds.every(id => localSelectedIds.includes(id))

    if (allSelected) {
      setLocalSelectedIds([])
      onSelectionChange?.([])
    } else {
      const newSelected = [...localSelectedIds, ...currentIds.filter(id => !localSelectedIds.includes(id))]
      setLocalSelectedIds(newSelected)
      onSelectionChange?.(newSelected)
    }
  }

  // Sorting function
  const handleSort = (key: string) => {
    setSortConfig(prev => {
      if (prev.key === key) {
        if (prev.direction === 'asc') return { key, direction: 'desc' }
        if (prev.direction === 'desc') return { key, direction: null }
      }
      return { key, direction: 'asc' }
    })
  }

  // Use server-side pagination if provided, otherwise client-side
  const isServerSidePagination = !disableClientPagination && serverTotalPages !== undefined

  // Calculate values based on pagination mode
  const effectiveCurrentPage = isServerSidePagination ? (serverCurrentPage ?? 0) + 1 : (localPage - 1) + 1
  const effectiveTotalPages = isServerSidePagination ? (serverTotalPages ?? 0) : 0
  const effectiveTotalElements = isServerSidePagination ? (serverTotalElements ?? 0) : data.length
  const effectivePageSize = isServerSidePagination ? (pageSizeProp ?? pageSize) : pageSize

  // For client-side pagination, apply sorting and search locally
  const sortedAndFilteredData = React.useMemo(() => {
    let result = data

    // Client-side search (only when NOT server-side pagination)
    if (!isServerSidePagination && searchTerm && searchKeysProp?.length) {
      const searchLower = searchTerm.toLowerCase()
      result = result.filter(row => {
        return searchKeysProp.some(key => {
          const value = row[key as keyof T]
          if (value === null || value === undefined) return false
          return String(value).toLowerCase().includes(searchLower)
        })
      })
    }

    // Client-side sorting (only when NOT server-side pagination)
    if (!isServerSidePagination && sortConfig.key && sortConfig.direction) {
      result = [...result].sort((a: any, b: any) => {
        const aVal = a[sortConfig.key]
        const bVal = b[sortConfig.key]
        if (aVal === bVal) return 0
        const comparison = aVal < bVal ? -1 : 1
        return sortConfig.direction === 'desc' ? -comparison : comparison
      })
    }

    return result
  }, [data, searchTerm, searchKeysProp, sortConfig, isServerSidePagination])

  // For client-side pagination (original behavior)
  const totalPages = isServerSidePagination ? effectiveTotalPages : Math.ceil(sortedAndFilteredData.length / pageSize)
  const paginatedData = React.useMemo(() => {
    if (isServerSidePagination) {
      return data
    }
    const start = (localPage - 1) * pageSize
    return sortedAndFilteredData.slice(start, start + pageSize)
  }, [sortedAndFilteredData, localPage, pageSize, isServerSidePagination, data])

  const handlePageChange = (page: number) => {
    if (isServerSidePagination && onPageChange) {
      onPageChange(page - 1) // Convert to 0-indexed
    } else {
      setLocalPage(Math.max(1, Math.min(totalPages, page)))
    }
  }

  // Handle search input changes for server-side search
  React.useEffect(() => {
    if (isServerSidePagination && onSearch) {
      onSearch(searchTerm)
    }
  }, [searchTerm, isServerSidePagination, onSearch])

  // Get current row IDs for selection
  const currentRowIds = paginatedData.map(row => (row.id ?? row._id ?? row.index) as string | number)

  const clearSearch = () => setSearchTerm('')

  return (
    <div className="space-y-6">
      {/* Header with title and actions */}
      {(title || subtitle || onAdd) && (
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            {title && <h1 className="text-headline font-system tracking-tight text-foreground">{title}</h1>}
            {subtitle && <p className="text-xs text-secondary">{subtitle}</p>}
          </div>
          {onAdd && (
            <button
              onClick={onAdd}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-foreground text-white text-xs font-semibold hover:bg-foreground/90 transition-all shadow-md apple-press"
            >
              <Plus size={16} /> {addButtonText}
            </button>
          )}
        </div>
      )}

      {/* Main Card */}
      <div className="bg-material-strong backdrop-blur-md rounded-3xl p-6 border border-material-border shadow-material">
        {/* Controls / Filter Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          <div className="relative w-full sm:w-80 flex items-center">
            <Search className="absolute left-3.5 w-4 h-4 text-secondary pointer-events-none" />
            <input
              type="text"
              placeholder={searchPlaceholder}
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value)
                if (!isServerSidePagination) {
                  setLocalPage(1)
                }
              }}
              className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-material-border bg-material/50 text-xs text-foreground outline-none focus:border-accent transition-colors"
            />
            {searchTerm && (
              <button
                onClick={clearSearch}
                className="absolute right-3.5 w-4 h-4 text-secondary hover:text-foreground transition-colors flex items-center justify-center"
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-material-border bg-material/50 text-xs font-medium text-foreground hover:bg-foreground/10 transition-colors apple-press">
              <Filter size={14} /> Filter
            </button>
          </div>
        </div>

        {/* Empty State */}
        {sortedAndFilteredData.length === 0 && (
          <div className="text-center py-12 px-4">
            <div className="w-16 h-16 rounded-full bg-material/50 flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-secondary opacity-50" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">
              {searchTerm ? 'No results found' : 'No data available'}
            </h3>
            <p className="text-sm text-secondary max-w-md mx-auto">
              {searchTerm
                ? `No items match "${searchTerm}". Try adjusting your search terms.`
                : 'There are no items to display in this section.'
              }
            </p>
          </div>
        )}

        {/* Table */}
        {sortedAndFilteredData.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-material-border text-xs font-semibold text-secondary uppercase tracking-wider">
                  {selectable && (
                    <th className="py-3 w-10">
                      <button
                        onClick={handleSelectAll}
                        className="rounded-sm focus:ring-2 focus:ring-accent focus:ring-offset-2 p-1 hover:bg-background transition-colors"
                        aria-label={localSelectedIds.length === currentRowIds.length ? "Deselect all" : "Select all"}
                        aria-pressed={localSelectedIds.length === currentRowIds.length}
                      >
                        {localSelectedIds.length === currentRowIds.length ? (
                          <div className="w-4 h-4 rounded-sm bg-accent text-white flex items-center justify-center">
                            <Check className="w-3 h-3" />
                          </div>
                        ) : (
                          <div className="w-4 h-4 rounded-sm border border-secondary opacity-50" />
                        )}
                      </button>
                    </th>
                  )}
                  {columns.map((column) => (
                    <th
                      key={String(column.key)}
                      className={cn(
                        "py-3 font-medium",
                        column.sortable && "cursor-pointer",
                        column.className || ''
                      )}
                      onClick={() => column.sortable && handleSort(String(column.key))}
                      aria-sort={
                        sortConfig.key === String(column.key)
                          ? sortConfig.direction === 'asc' ? 'ascending'
                          : sortConfig.direction === 'desc' ? 'descending' : 'none'
                          : 'none'
                      }
                    >
                      <div className="flex items-center gap-1.5">
                        {column.header}
                        {column.sortable && (
                          <span className="text-xs opacity-30" aria-hidden="true">
                            {sortConfig.key === String(column.key) ? (
                              sortConfig.direction === 'asc' ? '▲' : '▼'
                            ) : '△'}
                          </span>
                        )}
                      </div>
                    </th>
                  ))}
                  {actions && (
                    <th className="py-3 font-medium text-right">Actions</th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-material-border text-sm">
                {paginatedData.map((row: any, index: number) => {
                  const rowId = row.id ?? row._id ?? index
                  const isSelected = selectable && localSelectedIds.includes(rowId)
                  return (
                    <tr
                      key={rowId}
                      className={cn(
                        "hover:bg-foreground/5 transition-colors",
                        selectable && isSelected && "bg-accent/10"
                      )}
                    >
                      {selectable && (
                        <td className="py-3">
                          <button
                            onClick={() => handleSelectRow(rowId)}
                            className="rounded-full focus:ring-2 focus:ring-accent focus:ring-offset-2 p-1 hover:bg-background transition-colors"
                            aria-label={isSelected ? "Deselect row" : "Select row"}
                            aria-pressed={isSelected}
                          >
                            {isSelected ? (
                              <div className="w-4 h-4 rounded-full bg-accent text-white flex items-center justify-center">
                                <Check className="w-3 h-3" />
                              </div>
                            ) : (
                              <div className="w-4 h-4 rounded-full border border-secondary opacity-50" />
                            )}
                          </button>
                        </td>
                      )}
                      {columns.map((column) => (
                        <td key={String(column.key)} className="py-3">
                          {column.render ? column.render((row as any)[column.key], row) : (row as any)[column.key]}
                        </td>
                      ))}
                      {actions && (
                        <td className="py-3 text-right">
                          <div className="flex items-center justify-end gap-1">
                            {actions(row)}
                          </div>
                        </td>
                      )}
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {(totalPages > 1 || isServerSidePagination) && (
          <div className="flex items-center justify-between pt-4 mt-4 border-t border-material-border text-xs text-secondary">
            <span>
              {isServerSidePagination ? (
                <>Showing {effectiveCurrentPage * effectivePageSize - effectivePageSize + 1} to{' '}
                {Math.min(effectiveCurrentPage * effectivePageSize, effectiveTotalElements)} of {effectiveTotalElements} entries</>
              ) : (
                <>Showing {((localPage - 1) * pageSize) + 1} to{' '}
                {Math.min(localPage * pageSize, sortedAndFilteredData.length)} of {sortedAndFilteredData.length} entries</>
              )}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handlePageChange(effectiveCurrentPage - 1)}
                disabled={effectiveCurrentPage === 1}
                className="px-3 py-2 rounded-xl border border-material-border bg-material/50 text-secondary disabled:opacity-50 disabled:cursor-not-allowed hover:bg-foreground/10 apple-press disabled:hover:bg-material/50 transition-all"
              >
                <ArrowLeft size={14} />
              </button>
              <span className="text-secondary mx-2">
                Page {effectiveCurrentPage} of {totalPages}
              </span>
              <button
                onClick={() => handlePageChange(effectiveCurrentPage + 1)}
                disabled={isServerSidePagination ? (serverCurrentPage ?? 0) >= (serverTotalPages ?? 0) - 1 : effectiveCurrentPage === totalPages}
                className="px-3 py-2 rounded-xl border border-material-border bg-material/50 text-secondary disabled:opacity-50 disabled:cursor-not-allowed hover:bg-foreground/10 apple-press disabled:hover:bg-material/50 transition-all"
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