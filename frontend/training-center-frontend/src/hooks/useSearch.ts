import { useState, useMemo, useCallback, useEffect } from 'react'

export interface SearchOptions<T> {
  data: T[]
  searchKeys?: (keyof T)[]
  debounceMs?: number
  fuzzy?: boolean
}

export interface SearchResult<T> {
  searchTerm: string
  filteredData: T[]
  setSearchTerm: (term: string) => void
  clearSearch: () => void
  isSearching: boolean
}

/**
 * Professional search hook with fuzzy matching, debouncing, and multi-key support
 */
export function useSearch<T extends Record<string, any>>({
  data,
  searchKeys,
  debounceMs = 150,
  fuzzy = true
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

    const lowerSearchTerm = debouncedTerm.toLowerCase()

    return data.filter((row: T) => {
      // Check all searchable fields
      for (const key of terms) {
        const value = row[key]

        if (value === null || value === undefined) continue

        // Convert to string for comparison
        const stringValue = String(value).toLowerCase()

        if (fuzzy) {
          // Fuzzy match: check if search term appears anywhere in the value
          if (stringValue.includes(lowerSearchTerm)) {
            return true
          }

          // For fuzzy matching, also check for partial matches
          // e.g., searching "john" should match "john@example.com"
          const wordChars = lowerSearchTerm.replace(/[^a-z0-9]/g, '')
          const valueChars = stringValue.replace(/[^a-z0-9]/g, '')

          if (wordChars.length > 0) {
            let charIndex = 0
            for (const char of valueChars) {
              if (char === wordChars[charIndex]) {
                charIndex++
                if (charIndex === wordChars.length) {
                  return true
                }
              }
            }
          }
        } else {
          // Exact match
          if (stringValue.includes(lowerSearchTerm)) {
            return true
          }
        }
      }

      return false
    })
  }, [data, debouncedTerm, getSearchKeys, fuzzy])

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