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
}

export interface UseApiResult<T> {
  data: T | null
  loading: boolean
  error: string | null
  refetch: () => void
  retryCount: number
}

export function useApi<T>(endpoint: string, retries = 3, timeout = 10000): UseApiResult<T> {
  const { token } = useAuth()
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [retryCount, setRetryCount] = useState<number>(0)
  const abortControllerRef = useRef<AbortController | null>(null)

  const fetchData = useCallback(async () => {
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

    setLoading(true)
    setError(null)

    let attempts = 0
    const maxAttempts = retries

    while (attempts < maxAttempts) {
      try {
        const timeoutId = setTimeout(() => {
          throw new Error('Request timeout')
        }, timeout)

        const response = await fetch(endpoint, {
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

        const result = await response.json()
        setData(result)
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

        setRetryCount(attempts)

        if (attempts >= maxAttempts) {
          setError(err.message || 'Failed to fetch data after multiple attempts')
          setLoading(false)
          return
        }

        // Brief delay before retry
        await new Promise(resolve => setTimeout(resolve, 500 * attempts))
      }
    }
  }, [endpoint, token, retries, timeout])

  useEffect(() => {
    fetchData()

    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort()
      }
    }
  }, [fetchData])

  const refetch = useCallback(() => {
    setRetryCount(0)
    fetchData()
  }, [fetchData])

  return { data, loading, error, refetch, retryCount }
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