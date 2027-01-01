import { useAuth } from '../components/AuthContext'
import { useState, useEffect, useCallback, useRef } from 'react'

export interface PaginatedResponse<T> {
  content: T[]
  totalElements: number
  totalPages: number
  number: number
  size: number
  first: boolean
  last: boolean
  empty: boolean
  sort?: {
    sorted: boolean
    unsorted: boolean
    ascending: boolean
  }
}

export interface UsePaginatedApiResult<T> {
  data: T[]
  totalElements: number
  totalPages: number
  currentPage: number
  pageSize: number
  isFirstPage: boolean
  isLastPage: boolean
  loading: boolean
  error: string | null
  fetchData: (params?: { page?: number; size?: number; search?: string; sort?: string; direction?: 'asc' | 'desc' }) => void
  refetch: () => void
  loadMore: () => void
}

export function usePaginatedApi<T>(
  endpoint: string,
  initialPageSize = 10,
  retries = 3,
  timeout = 10000
): UsePaginatedApiResult<T> {
  const { token } = useAuth()
  const [data, setData] = useState<T[]>([])
  const [totalElements, setTotalElements] = useState<number>(0)
  const [totalPages, setTotalPages] = useState<number>(0)
  const [currentPage, setCurrentPage] = useState<number>(0) // 0-indexed for backend
  const [pageSize, setPageSize] = useState<number>(initialPageSize)
  const [isFirstPage, setIsFirstPage] = useState<boolean>(true)
  const [isLastPage, setIsLastPage] = useState<boolean>(true)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const abortControllerRef = useRef<AbortController | null>(null)
  const [currentParams, setCurrentParams] = useState<{ page?: number; size?: number; search?: string; sort?: string; direction?: 'asc' | 'desc' }>({})

  const fetchData = useCallback(async (params?: { page?: number; size?: number; search?: string; sort?: string; direction?: 'asc' | 'desc' }) => {
    if (!token) {
      setLoading(false)
      return
    }

    // Cancel any pending request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
    }

    abortControllerRef.current = new AbortController()
    const signal = abortControllerRef.current.signal

    // Merge params with current params
    const finalParams = {
      page: params?.page ?? currentPage,
      size: params?.size ?? pageSize,
      search: params?.search,
      sort: params?.sort,
      direction: params?.direction
    }
    setCurrentParams(finalParams)

    setLoading(true)
    setError(null)

    let attempts = 0
    const maxAttempts = retries

    // Build query string
    const queryParams = new URLSearchParams()
    if (finalParams.page !== undefined) queryParams.set('page', String(finalParams.page))
    if (finalParams.size !== undefined) queryParams.set('size', String(finalParams.size))
    if (finalParams.search) queryParams.set('search', finalParams.search)
    if (finalParams.sort) queryParams.set('sort', finalParams.sort)
    if (finalParams.direction) queryParams.set('direction', finalParams.direction)

    const url = `${endpoint}?${queryParams.toString()}`

    while (attempts < maxAttempts) {
      try {
        const timeoutId = setTimeout(() => {
          throw new Error('Request timeout')
        }, timeout)

        const response = await fetch(url, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          signal
        })

        clearTimeout(timeoutId)

        if (response.status === 401) {
          setError('Session expired. Please log in again.')
          setLoading(false)
          return
        }

        if (response.status === 403) {
          setError('You do not have permission to access this data.')
          setLoading(false)
          return
        }

        if (response.status === 429) {
          setError('Too many requests. Please wait and try again.')
          setLoading(false)
          return
        }

        if (response.status >= 500) {
          throw new Error(`Server error (${response.status}). Please try again.`)
        }

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({ message: 'Request failed' }))
          throw new Error(errorData.message || `HTTP error! status: ${response.status}`)
        }

        const result: PaginatedResponse<T> = await response.json()

        // For search operations, replace all data; for pagination, append
        if (params?.page !== undefined && params?.page > 0) {
          setData(prev => [...prev, ...(result.content || [])])
        } else {
          setData(result.content || [])
        }
        setTotalElements(result.totalElements || 0)
        setTotalPages(result.totalPages || 0)
        setCurrentPage(result.number || 0)
        setPageSize(result.size || pageSize)
        setIsFirstPage(result.first || result.number === 0)
        setIsLastPage(result.last || result.number === result.totalPages - 1)
        setLoading(false)
        return
      } catch (err: any) {
        attempts++

        // Don't retry on abort or client errors
        if (err.name === 'AbortError' || err.name === 'SyntaxError') {
          setError(err.message || 'Failed to process response')
          setLoading(false)
          return
        }

        if (attempts >= maxAttempts) {
          setError(err.message || 'Failed to fetch data after multiple attempts')
          setLoading(false)
          return
        }

        // Brief delay before retry
        await new Promise(resolve => setTimeout(resolve, 500 * attempts))
      }
    }
  }, [token, currentPage, pageSize, retries, timeout])

  useEffect(() => {
    fetchData()

    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort()
      }
    }
  }, [fetchData])

  const refetch = useCallback(() => {
    fetchData(currentParams)
  }, [fetchData, currentParams])

  const loadMore = useCallback(() => {
    if (!isLastPage && !loading) {
      fetchData({ page: currentPage + 1, size: pageSize, search: currentParams.search })
    }
  }, [fetchData, currentPage, pageSize, isLastPage, loading, currentParams.search])

  return {
    data,
    totalElements,
    totalPages,
    currentPage,
    pageSize,
    isFirstPage,
    isLastPage,
    loading,
    error,
    fetchData,
    refetch,
    loadMore
  }
}

export function useApiMutation() {
  const { token } = useAuth()

  const mutate = async (endpoint: string, method: 'GET' | 'POST' | 'PUT' | 'DELETE', body?: any) => {
    if (!token) throw new Error('Not authenticated')

    const response = await fetch(endpoint, {
      method,
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: body ? JSON.stringify(body) : undefined
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Request failed' }))
      throw new Error(error.message || `HTTP error! status: ${response.status}`)
    }

    return await response.json()
  }

  return { mutate }
}