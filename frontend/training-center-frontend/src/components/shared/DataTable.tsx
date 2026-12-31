import React from 'react'
import { Search, Filter, ArrowLeft, ArrowRight, Plus, ArrowUp, ArrowDown, Check } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface Column<T> {
  key: keyof T | string
  header: string
  render?: (value: any, row: T) => React.ReactNode
  className?: string
  sortable?: boolean
}

export type SortDirection = 'asc' | 'desc' | null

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
  selectable?: boolean
  selectedIds?: (string | number)[]
  onSelectionChange?: (ids: (string | number)[]) => void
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
  selectable = false,
  selectedIds = [],
  onSelectionChange,
}: DataTableProps<T>) {
  const [searchTerm, setSearchTerm] = React.useState('')
  const [currentPage, setCurrentPage] = React.useState(1)
  const [sortConfig, setSortConfig] = React.useState<{ key: string; direction: SortDirection }>({ key: '', direction: null })
  const [localSelectedIds, setLocalSelectedIds] = React.useState<(string | number)[]>(selectedIds)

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

  // Filter data based on search
  const filteredData = React.useMemo(() => {
    if (!searchTerm) return data
    const key = searchKey || (columns[0]?.key as string)
    return data.filter((row: any) => {
      const value = row[key]
      if (typeof value === 'string') {
        return value.toLowerCase().includes(searchTerm.toLowerCase())
      }
      if (typeof value === 'number') {
        return String(value).toLowerCase().includes(searchTerm.toLowerCase())
      }
      if (typeof value === 'object' && value !== null) {
        return JSON.stringify(value).toLowerCase().includes(searchTerm.toLowerCase())
      }
      return false
    })
  }, [data, searchTerm, searchKey, columns])

  // Apply sorting
  const sortedData = React.useMemo(() => {
    if (!sortConfig.key || !sortConfig.direction) return filteredData
    return [...filteredData].sort((a: any, b: any) => {
      const aVal = a[sortConfig.key]
      const bVal = b[sortConfig.key]

      if (aVal === bVal) return 0

      const comparison = aVal < bVal ? -1 : 1
      return sortConfig.direction === 'desc' ? -comparison : comparison
    })
  }, [filteredData, sortConfig])

  // Pagination
  const totalPages = Math.ceil(sortedData.length / pageSize)
  const paginatedData = React.useMemo(() => {
    const start = (currentPage - 1) * pageSize
    return sortedData.slice(start, start + pageSize)
  }, [sortedData, currentPage, pageSize])

  const handlePageChange = (page: number) => {
    setCurrentPage(Math.max(1, Math.min(totalPages, page)))
  }

  // Get current row IDs for selection
  const currentRowIds = paginatedData.map(row => (row.id ?? row._id ?? row.index) as string | number)

  const getSortIcon = (key: string) => {
    if (sortConfig.key !== key) return <ArrowUp className="w-3 h-3 opacity-30 group-hover:opacity-60 transition-opacity" />
    if (sortConfig.direction === 'asc') return <ArrowUp className="w-3 h-3 text-accent" />
    if (sortConfig.direction === 'desc') return <ArrowDown className="w-3 h-3 text-accent" />
    return <ArrowUp className="w-3 h-3 opacity-30 group-hover:opacity-60 transition-opacity" />
  }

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
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-4 top-4 w-4 h-4 text-secondary" />
            <input
              type="text"
              placeholder={searchPlaceholder}
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value)
                setCurrentPage(1)
              }}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-material-border bg-material/50 text-xs text-foreground outline-none focus:border-accent transition-colors"
            />
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-material-border bg-material/50 text-xs font-medium text-foreground hover:bg-foreground/10 transition-colors apple-press">
              <Filter size={14} /> Filter
            </button>
          </div>
        </div>

        {/* Empty State */}
        {filteredData.length === 0 && (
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
        {filteredData.length > 0 && (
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
                        column.sortable && "cursor-pointer group hover:bg-foreground/5 transition-colors",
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
                          <div className="opacity-0 group-hover:opacity-60 transition-opacity">
                            {getSortIcon(String(column.key))}
                          </div>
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
        {totalPages > 1 && (
          <div className="flex items-center justify-between pt-4 mt-4 border-t border-material-border text-xs text-secondary">
            <span>
              Showing {((currentPage - 1) * pageSize) + 1} to{' '}
              {Math.min(currentPage * pageSize, sortedData.length)} of {sortedData.length} entries
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-3 py-2 rounded-xl border border-material-border bg-material/50 text-secondary disabled:opacity-50 disabled:cursor-not-allowed hover:bg-foreground/10 apple-press disabled:hover:bg-material/50 transition-all"
              >
                <ArrowLeft size={14} />
              </button>
              <span className="text-secondary mx-2">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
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