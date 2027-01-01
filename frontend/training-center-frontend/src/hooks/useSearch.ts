import { useState, useMemo, useCallback, useEffect } from 'react'

export interface SearchOptions<T> {
  data: T[]
  searchKeys?: (keyof T)[]
  debounceMs?: number
  caseSensitive?: boolean
}

export interface SearchResult<T> {
  searchTerm: string
  filteredData: T[]
  setSearchTerm: (term: string) => void
  clearSearch: () => void
  isSearching: boolean
}

export interface ServerSearchFunctions {
  setSearch: (endpoint: string, query: string, loadPage: (params?: { page?: number; size?: number; search?: string }) => void) => void
  clearSearch: () => void
}

/**
 * Client-side search hook with case-insensitive substring matching, debouncing, and multi-key support
 */
export function useSearch<T extends Record<string, any>>({
  data,
  searchKeys,
  debounceMs = 150,
  caseSensitive = false
}: SearchOptions<T>): SearchResult<T> {
  const [searchTerm, setSearchTerm] = useState('')
  const [debouncedTerm, setDebouncedTerm] = useState('')
  const isSearching = searchTerm.length > 0

  // Debounce the search term
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedTerm(searchTerm)
    }, debounceMs)

    return () => clearTimeout(timer)
  }, [searchTerm, debounceMs])

  // Get all searchable keys from columns or data
  const getSearchKeys = useCallback((): (keyof T)[] => {
    if (searchKeys && searchKeys.length > 0) {
      return searchKeys
    }
    if (data.length > 0) {
      return Object.keys(data[0]) as (keyof T)[]
    }
    return []
  }, [data, searchKeys])

  const filteredData = useMemo(() => {
    const terms = getSearchKeys()

    if (!debouncedTerm || terms.length === 0) {
      return data
    }

    return data.filter((row: T) => {
      // Check all searchable fields for case-insensitive substring match
      for (const key of terms) {
        const value = row[key]

        if (value === null || value === undefined) continue

        // Convert to string for comparison
        const stringValue = String(value)
        const searchString = caseSensitive ? debouncedTerm : debouncedTerm.toLowerCase()
        const valueToTest = caseSensitive ? stringValue : stringValue.toLowerCase()

        // Case-insensitive substring match
        if (valueToTest.includes(searchString)) {
          return true
        }
      }

      return false
    })
  }, [data, debouncedTerm, getSearchKeys, caseSensitive])

  const clearSearch = useCallback(() => {
    setSearchTerm('')
  }, [])

  return {
    searchTerm,
    setSearchTerm,
    filteredData,
    clearSearch,
    isSearching
  }
}

/**
 * Hook for server-side search functionality - simpler version without searchEndpointRef
 */
export function useServerSearch(): ServerSearchFunctions {
  const clearSearch = useCallback(() => {
    // Clear is handled via setSearch calling loadPage with empty search
  }, [])

  const setSearch = useCallback((
    _endpoint: string,
    query: string,
    loadPage: (params?: { page?: number; size?: number; search?: string }) => void
  ) => {
    loadPage({ page: 0, search: query })
  }, [])

  return {
    setSearch,
    clearSearch
  }
}

/**
 * Simple hook for server-side search state management
 */
export function useSearchState(): {
  searchTerm: string
  setSearchTerm: (term: string) => void
  setSearch: (endpoint: string, query: string, loadPage: (params?: { page?: number; size?: number; search?: string }) => void) => void
  clearSearch: () => void
} {
  const [searchTerm, setSearchTerm] = useState('')

  const setSearch = useCallback((
    _endpoint: string,
    query: string,
    loadPage: (params?: { page?: number; size?: number; search?: string }) => void
  ) => {
    setSearchTerm(query)
    loadPage({ page: 0, search: query })
  }, [])

  const clearSearch = useCallback(() => {
    setSearchTerm('')
  }, [])

  return {
    searchTerm,
    setSearchTerm,
    setSearch,
    clearSearch
  }
}

/**
 * Utility function to get search highlighting
 */
export function getHighlightParts(text: string, highlight: string): string[] {
  if (!highlight) return [text]

  const lowerText = text.toLowerCase()
  const lowerHighlight = highlight.toLowerCase()

  const parts: string[] = []
  let lastIndex = 0
  let searchIndex = 0

  while (searchIndex < lowerText.length) {
    const foundIndex = lowerText.indexOf(lowerHighlight, searchIndex)

    if (foundIndex === -1) {
      parts.push(text.substring(lastIndex))
      break
    }

    if (foundIndex > lastIndex) {
      parts.push(text.substring(lastIndex, foundIndex))
    }

    const highlighted = text.substring(foundIndex, foundIndex + highlight.length)
    parts.push(`<mark class="bg-accent/30 px-0.5 rounded">${highlighted}</mark>`)

    lastIndex = foundIndex + highlight.length
    searchIndex = lastIndex
  }

  return parts
}