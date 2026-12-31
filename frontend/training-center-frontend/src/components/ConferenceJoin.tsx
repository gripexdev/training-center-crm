import React, { useState, useEffect } from 'react'
import { Button } from './ui/button'
import { Dialog, DialogFooter } from './ui/dialog'
import { Card } from './ui/card'
import type { Conference } from '../types'
import { useAuth } from './AuthContext'

interface ConferenceJoinProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  conference: Conference
}

export const ConferenceJoin: React.FC<ConferenceJoinProps> = ({ open, onOpenChange, conference }) => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { token, displayName } = useAuth()

  useEffect(() => {
    setError(null)
  }, [conference, open])

  const handleJoin = async () => {
    if (!conference.id) return
    setLoading(true)
    setError(null)
    try {
      const role = 'attendee'
      // Always send displayName from authenticated user - backend guarantees it will use a name from DB as fallback
      const displayNameParam = displayName ? `&displayName=${encodeURIComponent(displayName)}` : ''
      const response = await fetch(`/api/conferences/${conference.id}/join-url?role=${role}${displayNameParam}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Failed to generate join URL' }))
        throw new Error(errorData.message || 'Failed to generate join URL')
      }
      const data = await response.json()
      if (data.joinUrl) {
        // Absolute URL for BBB meetings - open in new tab
        if (data.joinUrl.startsWith('http')) {
          window.open(data.joinUrl, '_blank', 'noopener,noreferrer')
        } else {
          // Relative URL for mock meetings - navigate within the app
          window.location.href = data.joinUrl
        }
        onOpenChange(false)
      } else {
        setError('No join URL received from server')
      }
    } catch (e: any) {
      setError(e.message || 'Failed to join conference')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange} title={`Join Conference: ${conference.title}`}>
      <Card className="p-6">
        <div className="space-y-4 max-h-[70vh] overflow-y-auto">
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Conference Title</label>
            <p className="text-xs text-secondary">{conference.title}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Meeting ID</label>
            <p className="text-xs text-secondary font-mono">{conference.meetingId}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Joining as</label>
            <p className="text-xs text-secondary font-medium">{displayName || 'Unknown user'}</p>
          </div>
          {error && <p className="text-xs text-error">{error}</p>}
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="button" onClick={handleJoin} disabled={loading}>
              {loading ? 'Joining...' : 'Join Conference'}
            </Button>
          </DialogFooter>
        </div>
      </Card>
    </Dialog>
  )
}